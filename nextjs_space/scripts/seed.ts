
import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  try {
    // Create test user with admin privileges
    const testUserPassword = await hash('password123', 12);
    const testUser = await prisma.user.upsert({
      where: { email: 'test@cyberlingo.com' },
      update: {},
      create: {
        email: 'test@cyberlingo.com',
        passwordHash: testUserPassword,
        username: 'testuser',
        displayName: 'Test User',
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

    // Seed CISSP Domains - All Active for Phase 2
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
        isActive: true
      },
      {
        name: 'Security Architecture and Engineering',
        description: 'Secure design principles, security models, and architecture',
        order: 3,
        icon: 'building',
        color: '#0077B6',
        isActive: true
      },
      {
        name: 'Communication and Network Security',
        description: 'Network protocols, secure network architecture, and attacks',
        order: 4,
        icon: 'network',
        color: '#023E8A',
        isActive: true
      },
      {
        name: 'Identity and Access Management',
        description: 'Identity management, authentication, authorization, and accountability',
        order: 5,
        icon: 'user-check',
        color: '#03045E',
        isActive: true
      },
      {
        name: 'Security Assessment and Testing',
        description: 'Security testing, assessments, and security audits',
        order: 6,
        icon: 'search',
        color: '#370617',
        isActive: true
      },
      {
        name: 'Security Operations',
        description: 'Incident response, logging, monitoring, and forensics',
        order: 7,
        icon: 'activity',
        color: '#6A040F',
        isActive: true
      },
      {
        name: 'Software Development Security',
        description: 'Secure software development lifecycle and security controls',
        order: 8,
        icon: 'code',
        color: '#9D0208',
        isActive: true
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

    // ==========================================
    // DOMAIN 1: Security and Risk Management
    // ==========================================
    const securityRiskDomain = await prisma.domain.findFirst({
      where: { name: 'Security and Risk Management' }
    });

    if (securityRiskDomain) {
      const domain1Lessons = [
        {
          title: 'CIA Triad: The Foundation of Security',
          description: 'Master the three pillars of information security: Confidentiality, Integrity, and Availability.',
          content: `# CIA Triad: The Foundation of Security

## Introduction

The **CIA Triad** is the cornerstone of information security. Understanding these three principles is essential for any security professional.

## Confidentiality

**Definition**: Ensuring that information is accessible only to those authorized to access it.

### Key Concepts:
- **Encryption**: Transform data into unreadable format
- **Access Controls**: Limit who can view information
- **Authentication**: Verify user identity before granting access
- **Need-to-Know Principle**: Grant access only to necessary information

### Real-World Example:
A hospital encrypts patient medical records so that only authorized doctors and nurses can access them. This protects patient privacy and complies with HIPAA regulations.

## Integrity

**Definition**: Ensuring that information remains accurate, complete, and unaltered.

### Key Concepts:
- **Hashing**: Verify data hasn't been tampered with
- **Digital Signatures**: Prove authenticity of documents
- **Version Control**: Track changes over time
- **Input Validation**: Prevent malicious data entry

### Real-World Example:
Banks use checksums and digital signatures to ensure that financial transactions haven't been altered during transmission. If even one digit changes, the hash will be different.

## Availability

**Definition**: Ensuring that information and systems are accessible when needed.

### Key Concepts:
- **Redundancy**: Backup systems and data
- **DDoS Protection**: Prevent service disruptions
- **Disaster Recovery**: Plans to restore operations
- **High Availability**: Design systems for 99.99% uptime

### Real-World Example:
E-commerce websites use load balancers and redundant servers to ensure customers can always make purchases, even during peak traffic or if one server fails.

## Balancing the Triad

Security professionals must balance all three elements:
- **Too much confidentiality** can reduce availability
- **Maximum availability** might compromise confidentiality
- **Strict integrity** controls can slow down access

## Key Takeaways

✅ **Confidentiality** protects data from unauthorized access  
✅ **Integrity** ensures data accuracy and trustworthiness  
✅ **Availability** guarantees access when needed  
✅ Security requires balancing all three principles`,
          order: 1,
          estimatedMinutes: 12,
          difficulty: 'beginner'
        },
        {
          title: 'Risk Assessment Fundamentals',
          description: 'Learn how to identify, analyze, and evaluate risks in cybersecurity.',
          content: `# Risk Assessment Fundamentals

## What is Risk?

**Risk** = Likelihood × Impact

Risk is the potential for loss or damage when a threat exploits a vulnerability.

## Core Components

### 1. Assets
What are we protecting?
- Data (customer information, intellectual property)
- Systems (servers, networks, applications)
- People (employees, customers)
- Reputation (brand value, trust)

### 2. Threats
What could go wrong?
- **External**: Hackers, malware, natural disasters
- **Internal**: Malicious insiders, human error
- **Environmental**: Power outages, fires, floods

### 3. Vulnerabilities
What weaknesses can be exploited?
- Unpatched software
- Weak passwords
- Misconfigured systems
- Lack of encryption

### 4. Impact
What are the consequences?
- Financial loss
- Data breach
- Service disruption
- Legal penalties
- Reputation damage

## Risk Assessment Process

### Step 1: Identify Assets
Create an inventory of what needs protection and assign value ratings.

### Step 2: Identify Threats
Determine what could harm each asset (threat modeling).

### Step 3: Identify Vulnerabilities
Find weaknesses that threats could exploit (vulnerability scanning).

### Step 4: Analyze Risk
Calculate risk level:
- **Low Risk**: Unlikely and minimal impact
- **Medium Risk**: Moderate likelihood or impact
- **High Risk**: Likely and severe impact

### Step 5: Prioritize Risks
Focus on risks with highest likelihood × impact scores.

## Risk Treatment Options

### 1. Risk Avoidance
Eliminate the activity causing risk.
*Example*: Not storing credit card data (use payment processor instead)

### 2. Risk Mitigation
Reduce likelihood or impact.
*Example*: Install firewalls, implement MFA, train employees

### 3. Risk Transfer
Share risk with another party.
*Example*: Purchase cyber insurance, outsource to cloud provider

### 4. Risk Acceptance
Accept the risk when cost of mitigation exceeds potential loss.
*Example*: Accept risk of stolen office supplies vs. cost of inventory system

## Qualitative vs. Quantitative Analysis

### Qualitative
Uses descriptive scales (Low/Medium/High, 1-5 ratings)
- **Pros**: Faster, easier to understand
- **Cons**: Subjective, less precise

### Quantitative
Uses numerical values and calculations
- **ALE (Annual Loss Expectancy)** = SLE × ARO
- **SLE (Single Loss Expectancy)**: Cost per incident
- **ARO (Annual Rate of Occurrence)**: Frequency per year

*Example*: Data breach costs $500,000 (SLE) and happens 0.2 times/year (ARO)
ALE = $500,000 × 0.2 = $100,000/year

## Key Frameworks

- **NIST Risk Management Framework (RMF)**
- **ISO 27005** - Information Security Risk Management
- **OCTAVE** - Operationally Critical Threat, Asset, and Vulnerability Evaluation
- **FAIR** - Factor Analysis of Information Risk

## Best Practices

✅ Conduct regular risk assessments (at least annually)  
✅ Involve stakeholders from all departments  
✅ Document everything  
✅ Reassess after major changes  
✅ Use both qualitative and quantitative methods  
✅ Create a risk register to track all risks`,
          order: 2,
          estimatedMinutes: 18,
          difficulty: 'intermediate'
        },
        {
          title: 'Security Governance and Policies',
          description: 'Understand how to establish and maintain an effective security governance framework.',
          content: `# Security Governance and Policies

## What is Security Governance?

**Security Governance** is the system of rules, practices, and processes by which an organization directs and controls its security activities.

It ensures security aligns with business objectives and regulatory requirements.

## Governance vs. Management

### Governance (Strategic)
- **What** and **why** decisions
- Sets direction and priorities
- Board and executive level
- Long-term focus

### Management (Tactical)
- **How** and **when** execution
- Implements governance decisions
- Operational level
- Day-to-day focus

## Security Governance Framework

### 1. Policies
High-level statements of intent
- Approved by senior management
- Mandatory compliance
- Reviewed annually

*Example*: "All employees must use strong passwords and enable MFA"

### 2. Standards
Specific mandatory requirements
- Technical specifications
- Configuration baselines
- Compliance criteria

*Example*: "Passwords must be minimum 12 characters with complexity requirements"

### 3. Procedures
Step-by-step instructions
- How to implement standards
- Operational guidelines
- Detailed workflows

*Example*: "To reset your password: 1) Go to portal.company.com..."

### 4. Guidelines
Recommended best practices
- Optional but advised
- Flexible implementation
- Suggestions for improvement

*Example*: "Consider using a password manager like..."

## Key Security Policies

### Acceptable Use Policy (AUP)
Defines appropriate use of company resources
- What employees can and cannot do
- Personal use limits
- Social media guidelines
- Consequences for violations

### Information Classification Policy
Categorizes data by sensitivity
- **Public**: No harm if disclosed
- **Internal**: Limited to employees
- **Confidential**: Restricted access
- **Secret**: Highest protection

### Access Control Policy
Defines who can access what
- Least privilege principle
- Need-to-know basis
- Regular access reviews
- Termination procedures

### Incident Response Policy
How to handle security incidents
- Reporting procedures
- Response team roles
- Communication protocols
- Post-incident review

### Business Continuity Policy
Ensures operations continue during disruptions
- Disaster recovery plans
- Backup requirements
- RTO (Recovery Time Objective)
- RPO (Recovery Point Objective)

## Roles and Responsibilities

### Board of Directors
- Ultimate accountability
- Approve major policies
- Allocate resources
- Oversight of risk management

### Senior Management
- Set security strategy
- Champion security culture
- Provide resources
- Monitor compliance

### Chief Information Security Officer (CISO)
- Develop security program
- Manage security team
- Report to board/executives
- Bridge business and security

### Security Steering Committee
- Cross-functional oversight
- Prioritize initiatives
- Resolve conflicts
- Review metrics

### Data Owners
- Business leaders
- Define classification
- Authorize access
- Responsible for data protection

### Data Custodians
- IT administrators
- Implement controls
- Maintain systems
- Execute owner decisions

### End Users
- Follow policies
- Protect credentials
- Report incidents
- Complete training

## Compliance and Regulations

### Common Frameworks
- **SOX** (Sarbanes-Oxley): Financial reporting
- **HIPAA**: Healthcare data privacy
- **PCI DSS**: Credit card data security
- **GDPR**: EU data protection
- **CCPA**: California privacy
- **FISMA**: Federal information security

### Due Diligence vs. Due Care
- **Due Diligence**: Identifying and understanding risks
- **Due Care**: Taking reasonable actions to mitigate risks

## Security Program Metrics

### Leading Indicators (Predictive)
- Phishing simulation click rates
- Patch deployment speed
- Training completion rates
- Vulnerability scan frequency

### Lagging Indicators (Historical)
- Number of incidents
- Mean time to detect (MTTD)
- Mean time to respond (MTTR)
- Cost of breaches

## Key Takeaways

✅ Governance provides strategic direction  
✅ Policies flow from governance framework  
✅ Everyone has security responsibilities  
✅ Compliance requires both due diligence and due care  
✅ Measure what matters`,
          order: 3,
          estimatedMinutes: 20,
          difficulty: 'intermediate'
        },
        {
          title: 'Business Continuity and Disaster Recovery',
          description: 'Learn how to ensure business operations continue during and after disruptions.',
          content: `# Business Continuity and Disaster Recovery

## Understanding Business Continuity

**Business Continuity** is the capability of an organization to continue delivery of products or services at acceptable predefined levels following a disruptive incident.

## BC vs. DR vs. COOP

### Business Continuity Planning (BCP)
Holistic approach to maintaining all business operations

### Disaster Recovery (DR)
Subset of BCP focused on restoring IT systems and data

### Continuity of Operations Plan (COOP)
Government/military term for maintaining essential functions

## Key Concepts

### Recovery Time Objective (RTO)
Maximum acceptable time to restore a system after disruption
*Example*: Email must be restored within 4 hours

### Recovery Point Objective (RPO)
Maximum acceptable data loss measured in time
*Example*: Can tolerate losing up to 24 hours of data

### Maximum Tolerable Downtime (MTD)
Longest time a system can be unavailable before causing irreparable harm
*Example*: Trading system MTD = 15 minutes

## BCP Development Process

### Phase 1: Business Impact Analysis (BIA)

**Purpose**: Identify critical business functions and their dependencies

**Steps**:
1. Identify critical business processes
2. Determine dependencies (people, systems, data, facilities)
3. Assess impact of disruptions
4. Determine MTD, RTO, and RPO for each function
5. Prioritize recovery efforts

**Impact Categories**:
- Financial loss
- Regulatory penalties
- Reputation damage
- Loss of customers
- Safety concerns

### Phase 2: Risk Assessment
Identify threats that could disrupt operations:
- Natural disasters (earthquakes, floods, hurricanes)
- Technical failures (power outages, hardware failures)
- Human threats (cyberattacks, terrorism, errors)
- Supply chain disruptions
- Pandemic

### Phase 3: Strategy Development

**Recovery Strategies**:

1. **Hot Site**
   - Fully equipped backup facility
   - Real-time data replication
   - Immediate failover capability
   - Most expensive option
   - RTO: Minutes to hours

2. **Warm Site**
   - Partially equipped facility
   - Some equipment pre-installed
   - Requires configuration and data restore
   - Moderate cost
   - RTO: Hours to days

3. **Cold Site**
   - Empty space with basic utilities
   - Requires equipment delivery and setup
   - Least expensive
   - RTO: Days to weeks

4. **Cloud-Based Recovery**
   - Virtual infrastructure in cloud
   - Scalable and cost-effective
   - Geographic redundancy
   - RTO: Varies by configuration

5. **Mobile Site**
   - Portable facility delivered to location
   - Used for extended disruptions
   - Flexible deployment

### Phase 4: Plan Development

**Components of a BC Plan**:
- **Executive Summary**: High-level overview
- **Purpose and Scope**: What the plan covers
- **Roles and Responsibilities**: Who does what
- **Notification Procedures**: Who to contact and how
- **Recovery Procedures**: Step-by-step instructions
- **Resource Requirements**: What's needed for recovery
- **Alternative Sites**: Backup locations
- **Communication Plan**: Internal and external messaging

### Phase 5: Testing and Maintenance

**Testing Types**:

1. **Tabletop Exercise**
   - Walkthrough scenarios
   - Discuss responses
   - Identify gaps
   - Low cost, low impact

2. **Walkthrough Test**
   - More detailed than tabletop
   - Review specific procedures
   - Practice decision-making

3. **Simulation Test**
   - Role-playing exercise
   - Simulated crisis scenario
   - Test communication and coordination

4. **Parallel Test**
   - Run backup systems alongside production
   - Verify functionality without disruption
   - Common for IT systems

5. **Full Interruption Test**
   - Actual failover to backup site
   - Highest risk and cost
   - Most realistic validation
   - Usually done off-hours

**Maintenance Activities**:
- Annual plan reviews and updates
- Testing at least annually
- Training for all personnel
- Update after organizational changes
- Incorporate lessons learned

## Backup Strategies

### Backup Types

1. **Full Backup**
   - Complete copy of all data
   - Fastest restore
   - Slowest backup
   - Most storage space

2. **Incremental Backup**
   - Only changed since last backup
   - Fastest backup
   - Slower restore (need full + all incrementals)
   - Least storage space

3. **Differential Backup**
   - Changed since last full backup
   - Moderate backup speed
   - Moderate restore speed (need full + last differential)
   - Moderate storage

### 3-2-1 Backup Rule
- **3** copies of data
- **2** different media types
- **1** copy offsite

## Crisis Communication

### Internal Communication
- Employee safety and welfare
- Status updates
- Recovery instructions
- Support resources

### External Communication
- Customers and partners
- Media and public
- Regulators
- Investors

**Spokesperson**: Designated communicator, usually senior executive

## Key Regulations

- **ISO 22301**: Business Continuity Management
- **NIST SP 800-34**: Contingency Planning Guide
- **FFIEC**: Financial sector BC requirements
- **HIPAA**: Healthcare continuity requirements

## Key Takeaways

✅ BCP ensures business survival during disruptions  
✅ RTO and RPO drive recovery strategy decisions  
✅ Regular testing validates plan effectiveness  
✅ Communication is critical during crises  
✅ Plans must be updated regularly`,
          order: 4,
          estimatedMinutes: 22,
          difficulty: 'advanced'
        },
        {
          title: 'Legal and Regulatory Compliance',
          description: 'Navigate the complex landscape of cybersecurity laws and regulations.',
          content: `# Legal and Regulatory Compliance

## Why Compliance Matters

Failing to comply with laws and regulations can result in:
- **Financial penalties**: Millions in fines
- **Legal liability**: Lawsuits and criminal charges
- **Reputation damage**: Loss of customer trust
- **Business disruption**: Suspension of operations

## Key Legal Concepts

### Due Diligence
Taking reasonable steps to identify and understand risks
*Example*: Conducting vendor security assessments before contracting

### Due Care
Taking reasonable actions to mitigate identified risks
*Example*: Implementing encryption after identifying data exposure risk

### Liability
Legal responsibility for harm or damages
- **Negligence**: Failure to exercise reasonable care
- **Gross Negligence**: Reckless disregard for safety
- **Breach of Duty**: Violation of legal obligation

### Prudent Person Rule
Security professionals must act with the care, diligence, and skill that a prudent person would exercise in similar circumstances

## Major Compliance Frameworks

### 1. General Data Protection Regulation (GDPR)

**Scope**: EU residents' personal data (applies globally)

**Key Requirements**:
- **Lawful Basis**: Must have legal ground for processing
- **Consent**: Clear, specific, informed agreement
- **Data Minimization**: Collect only what's necessary
- **Right to Access**: Individuals can request their data
- **Right to Erasure**: "Right to be forgotten"
- **Data Protection Officer**: Required for certain organizations
- **72-Hour Breach Notification**: To supervisory authority

**Penalties**: Up to €20 million or 4% of annual global revenue

### 2. California Consumer Privacy Act (CCPA)

**Scope**: California residents' personal information

**Key Rights**:
- Know what data is collected
- Delete personal information
- Opt-out of data sales
- Non-discrimination for exercising rights

**Requirements**:
- Privacy policy disclosure
- Opt-out mechanism
- Data security measures

**Penalties**: Up to $7,500 per intentional violation

### 3. Health Insurance Portability and Accountability Act (HIPAA)

**Scope**: Protected Health Information (PHI) in healthcare

**Key Rules**:
- **Privacy Rule**: Controls PHI use and disclosure
- **Security Rule**: Safeguards for ePHI
- **Breach Notification Rule**: Report breaches within 60 days

**Requirements**:
- Risk assessments
- Access controls
- Audit controls
- Encryption (addressable)
- Business Associate Agreements (BAAs)

**Penalties**: Up to $1.9 million per violation category per year

### 4. Payment Card Industry Data Security Standard (PCI DSS)

**Scope**: Organizations that handle credit card data

**12 Requirements** (6 Control Objectives):
1. **Build and Maintain Secure Network**
   - Install and maintain firewall
   - Don't use vendor defaults

2. **Protect Cardholder Data**
   - Protect stored data
   - Encrypt transmission over public networks

3. **Maintain Vulnerability Management**
   - Use and update antivirus
   - Develop secure systems

4. **Implement Strong Access Control**
   - Restrict data access by business need
   - Assign unique ID to each person
   - Restrict physical access

5. **Regularly Monitor and Test Networks**
   - Track and monitor access
   - Test security systems regularly

6. **Maintain Information Security Policy**
   - Maintain security policy

**Compliance Levels**:
- **Level 1**: >6M transactions/year
- **Level 2**: 1-6M transactions/year
- **Level 3**: 20K-1M e-commerce transactions/year
- **Level 4**: <20K e-commerce or <1M total transactions/year

**Penalties**: Fines from card brands + potential ban from processing cards

### 5. Sarbanes-Oxley Act (SOX)

**Scope**: Publicly traded companies in US

**Key Requirements**:
- **Section 302**: Management certification of controls
- **Section 404**: Internal control assessment
- **Section 409**: Real-time disclosure of material changes

**IT Impact**:
- Change management controls
- Access controls
- Data retention
- Audit trails

**Penalties**: Up to $5 million and 20 years imprisonment for executives

### 6. Federal Information Security Management Act (FISMA)

**Scope**: Federal agencies and contractors

**Requirements**:
- Risk-based approach
- Follow NIST standards (800-series)
- Categorize information systems
- Security controls implementation
- Annual certification and accreditation

### 7. Gramm-Leach-Bliley Act (GLBA)

**Scope**: Financial institutions

**Key Rules**:
- **Financial Privacy Rule**: Privacy notices to customers
- **Safeguards Rule**: Security program requirements
- **Pretexting Provisions**: Prevent social engineering

## International Considerations

### Data Sovereignty
Data must reside in specific geographic locations
*Example*: Russian data localization law requires data on Russian citizens be stored in Russia

### Data Localization
Legal requirements to store or process data within national borders

### Cross-Border Data Transfers
**GDPR Mechanisms**:
- **Adequacy Decisions**: EU approves country's privacy laws
- **Standard Contractual Clauses (SCCs)**: Pre-approved contracts
- **Binding Corporate Rules (BCRs)**: Internal company policies

## Intellectual Property

### Copyright
Protects original works of authorship
- Software code
- Documentation
- Digital content
*Duration*: Author's life + 70 years

### Trademark
Protects brand names, logos, slogans
*Duration*: Renewable indefinitely

### Patents
Protects inventions and processes
*Duration*: 20 years from filing

### Trade Secrets
Protects confidential business information
- Formulas, practices, designs
- No registration required
- Protection ends when secret is revealed

## Computer Crime Laws

### Computer Fraud and Abuse Act (CFAA) - US
Criminalizes unauthorized access to computers
- Exceeding authorized access
- Trafficking in passwords
- Transmitting malware
*Penalties*: Up to 10 years imprisonment

### Council of Europe Convention on Cybercrime (Budapest Convention)
International treaty on internet and computer crime
- Illegal access
- Data interference
- System interference
- Child pornography

## Compliance Program Elements

### 1. Governance Structure
- Compliance officer
- Compliance committee
- Board oversight

### 2. Risk Assessment
- Identify applicable regulations
- Gap analysis
- Prioritize compliance efforts

### 3. Policies and Procedures
- Document requirements
- Implementation guidance
- Regular updates

### 4. Training and Awareness
- Role-based training
- Annual refreshers
- Compliance culture

### 5. Monitoring and Auditing
- Continuous monitoring
- Internal audits
- External assessments

### 6. Response and Remediation
- Violation response procedures
- Corrective action plans
- Lessons learned

## Key Takeaways

✅ Compliance is not optional—it's legally required  
✅ Penalties for non-compliance can be severe  
✅ Different regulations have different requirements  
✅ Global operations require understanding multiple frameworks  
✅ Compliance is an ongoing process, not a one-time project  
✅ Documentation is critical for demonstrating compliance`,
          order: 5,
          estimatedMinutes: 25,
          difficulty: 'advanced'
        }
      ];

      for (const lessonData of domain1Lessons) {
        const existingLesson = await prisma.lesson.findFirst({
          where: {
            domainId: securityRiskDomain.id,
            title: lessonData.title
          }
        });
        
        if (existingLesson) {
          await prisma.lesson.update({
            where: { id: existingLesson.id },
            data: lessonData
          });
          console.log(`✅ Lesson updated: ${lessonData.title}`);
        } else {
          await prisma.lesson.create({
            data: {
              ...lessonData,
              domainId: securityRiskDomain.id
            }
          });
          console.log(`✅ Lesson created: ${lessonData.title}`);
        }
      }
    }

    // ==========================================
    // DOMAIN 2: Asset Security
    // ==========================================
    const assetSecurityDomain = await prisma.domain.findFirst({
      where: { name: 'Asset Security' }
    });

    if (assetSecurityDomain) {
      // Enable Domain 2
      await prisma.domain.update({
        where: { id: assetSecurityDomain.id },
        data: { isActive: true }
      });

      const domain2Lessons = [
        {
          title: 'Information and Data Classification',
          description: 'Learn how to classify and label information assets based on sensitivity and value.',
          content: `# Information and Data Classification

## Why Classify Data?

Data classification helps organizations:
- **Protect** sensitive information appropriately
- **Comply** with regulations (GDPR, HIPAA, etc.)
- **Allocate** security resources efficiently
- **Make decisions** about data handling

## Classification Levels

### Government/Military Classification

**Top Secret**
- Exceptional damage to national security if disclosed
- Highest protection requirements
- Examples: Nuclear secrets, intelligence sources

**Secret**
- Serious damage to national security
- Strong protection controls
- Examples: Military plans, diplomatic cables

**Confidential**
- Damage to national security
- Standard protective measures
- Examples: Troop movements, budget documents

**Unclassified**
- No harm if publicly available
- May still have distribution controls
- Examples: Public policies, general information

### Commercial/Business Classification

**Confidential (Highly Sensitive)**
- Significant harm if disclosed
- Restricted to specific individuals
- Examples: Trade secrets, M&A plans, executive compensation

**Private (Internal Use)**
- Moderate harm if disclosed
- Restricted to employees
- Examples: Employee directories, internal policies, budget details

**Sensitive**
- Minor harm if disclosed
- May be shared with partners under NDA
- Examples: Product roadmaps, customer lists

**Public**
- No harm if disclosed
- Can be freely shared
- Examples: Marketing materials, press releases, job postings

## Classification Criteria

### Data Sensitivity
- Personal identifiable information (PII)
- Financial data
- Health records
- Intellectual property
- Legal/contractual obligations

### Regulatory Requirements
- GDPR personal data
- HIPAA protected health information (PHI)
- PCI DSS card holder data
- Export-controlled data

### Business Impact
- Revenue impact
- Competitive advantage
- Reputation risk
- Customer trust

### Age and Relevance
- Current data vs historical
- Active projects vs archived
- Time-sensitivity of information

## Classification Process

### Step 1: Identify Data Assets
Create inventory of all data:
- Structured data (databases)
- Unstructured data (documents, emails)
- Data in motion (network traffic)
- Data at rest (storage)
- Data in use (memory, processing)

### Step 2: Determine Owner
Assign a **Data Owner** (business leader responsible for the data)
- Defines classification level
- Authorizes access
- Determines retention period
- Accountable for protection

### Step 3: Assess and Classify
Evaluate data against classification criteria:
- What type of information is it?
- What regulations apply?
- What's the business impact if leaked?
- Who needs access?

### Step 4: Label Data
Apply classification labels:
- Document headers/footers
- File metadata
- Database tags
- Email subject lines
- Website indicators

### Step 5: Implement Controls
Apply appropriate security controls based on classification:

**Confidential Controls:**
- Encryption (at rest and in transit)
- Multi-factor authentication
- Access logging and monitoring
- Data loss prevention (DLP)
- Regular access reviews

**Private Controls:**
- Access controls
- Authentication
- Basic logging
- Secure transmission

**Public Controls:**
- Integrity protection
- Availability assurance
- Backup and recovery

### Step 6: Review and Update
- Regular classification reviews (at least annually)
- Reclassify when sensitivity changes
- Update controls as needed
- Audit compliance

## Handling Requirements by Classification

| Aspect | Confidential | Private | Public |
|--------|-------------|---------|--------|
| Storage | Encrypted, access-controlled | Secure servers | Standard storage |
| Transmission | Encrypted channels (TLS/VPN) | Secure networks | Any method |
| Access | Need-to-know, MFA required | Authenticated employees | Anyone |
| Sharing | Written authorization only | Internal only | Freely shareable |
| Disposal | Secure destruction, certificate | Secure deletion | Standard deletion |
| Backup | Encrypted, offsite | Regular backups | Standard backups |

## Data Life Cycle

### Creation
- Classify at creation
- Apply labels
- Set retention period

### Storage
- Store according to classification
- Apply security controls
- Regular backups

### Use/Sharing
- Access controls enforced
- Audit trail maintained
- DLP monitors transmission

### Archive
- Move to long-term storage
- Maintain protection controls
- Document retention policy

### Destruction
- Secure disposal methods
- Certificate of destruction
- Update records

## Common Challenges

### Over-Classification
Labeling too much data as sensitive
- Wastes resources
- Reduces productivity
- Users may ignore labels

### Under-Classification
Not recognizing data sensitivity
- Inadequate protection
- Compliance violations
- Data breaches

### Inconsistent Application
Different people classifying differently
- Confusion
- Gaps in protection
- Audit findings

**Solution**: Clear guidelines, training, automated tools

## Automated Classification Tools

### Content-Based Classification
Scans document content for patterns:
- SSNs, credit card numbers
- Keywords (confidential, trade secret)
- Regular expressions

### Context-Based Classification
Uses metadata and context:
- Document author
- Creation location
- Associated project
- Recipient list

### User-Based Classification
Prompts users to classify:
- Drop-down menus
- Classification wizards
- Policy guidance

## Key Takeaways

✅ Classification drives appropriate protection  
✅ Data owners are responsible for classification  
✅ Labels must be clear and visible  
✅ Controls should match classification level  
✅ Regular reviews ensure accuracy`,
          order: 1,
          estimatedMinutes: 18,
          difficulty: 'beginner'
        },
        {
          title: 'Asset Ownership and Accountability',
          description: 'Understand roles and responsibilities in asset management.',
          content: `# Asset Ownership and Accountability

## Key Roles in Asset Management

### Data Owner
**Who**: Senior business leader (VP, Director)
**Responsibilities**:
- Determine data classification
- Define access requirements
- Authorize access requests
- Set retention periods
- Ultimate accountability for data protection

**Example**: VP of HR owns employee personal data

### Data Custodian
**Who**: IT administrators, database admins
**Responsibilities**:
- Implement owner's decisions
- Maintain systems and storage
- Apply security controls
- Perform backups
- Execute technical protections

**Example**: IT team manages HR database servers

### Data User
**Who**: Employees who access data
**Responsibilities**:
- Follow acceptable use policies
- Protect credentials
- Handle data per classification
- Report security incidents
- Complete required training

**Example**: HR staff accessing employee records

### Data Steward
**Who**: Subject matter expert for data quality
**Responsibilities**:
- Ensure data accuracy
- Define data standards
- Monitor data quality
- Coordinate data governance
- Bridge business and IT

**Example**: HR manager ensuring employee data accuracy

## Asset Inventory Management

### What to Inventory

**Hardware Assets**:
- Servers
- Workstations
- Mobile devices
- Network equipment
- IoT devices
- Storage devices

**Software Assets**:
- Operating systems
- Applications
- Licenses
- Custom code
- Open source components

**Data Assets**:
- Databases
- File shares
- Cloud storage
- Backups
- Archives

**Information Assets**:
- Intellectual property
- Business processes
- Documentation
- Contracts

### Asset Attributes to Track

- **Asset ID**: Unique identifier
- **Description**: What it is
- **Owner**: Who's responsible
- **Location**: Physical/logical location
- **Classification**: Sensitivity level
- **Value**: Replacement/business value
- **Criticality**: Impact if unavailable
- **Dependencies**: Related assets
- **Status**: Active/retired/in maintenance

## Asset Valuation

### Quantitative Valuation
Monetary value calculation:
- **Purchase/Replacement Cost**: What it costs to replace
- **Revenue Generation**: Income it produces
- **Cost Avoidance**: Expenses it prevents
- **Liability Cost**: Penalties if breached

**Example**: Customer database value = replacement cost ($500K) + potential breach fines ($2M) + revenue loss ($5M) = $7.5M

### Qualitative Valuation
Non-monetary assessment:
- **Reputation Impact**: Brand damage
- **Competitive Advantage**: Market position
- **Regulatory Compliance**: Legal requirements
- **Operational Impact**: Business disruption

**Example**: Source code = High value (competitive advantage + IP)

## Change Management

### Why Change Management Matters
Uncontrolled changes lead to:
- Security vulnerabilities
- System outages
- Compliance violations
- Data loss

### Change Management Process

**1. Request**
- Submit change request
- Document purpose and scope
- Identify affected systems

**2. Review**
- Impact assessment
- Risk analysis
- Resource requirements
- Rollback plan

**3. Approval**
- Change advisory board (CAB) review
- Management approval
- Security approval for high-risk changes

**4. Implementation**
- Schedule change window
- Execute change
- Monitor during implementation
- Document actual changes

**5. Verification**
- Test functionality
- Verify security controls
- Confirm no adverse impact
- User acceptance testing

**6. Documentation**
- Update asset inventory
- Update configuration database
- Document lessons learned
- Close change ticket

### Emergency Changes
For critical issues requiring immediate action:
- Document after the fact
- Limited approval process
- Post-implementation review
- Root cause analysis

## Configuration Management

**Configuration Item (CI)**: Any asset that needs to be managed and controlled

### Configuration Management Database (CMDB)
Centralized repository tracking:
- All configuration items
- Relationships between CIs
- Configuration baselines
- Change history

**Benefits**:
- Impact analysis for changes
- Dependency mapping
- Compliance reporting
- Incident troubleshooting

### Baseline Configuration
Approved configuration standard:
- Operating system settings
- Application configurations
- Security controls
- Network settings

**Purpose**: Ensure consistency and security

## Asset Lifecycle Management

### Acquisition
- Define requirements
- Vendor selection
- Security review
- Procurement
- Asset tagging

### Deployment
- Configuration per baseline
- Security hardening
- Testing
- Documentation
- User training

### Maintenance
- Patch management
- Performance monitoring
- Security updates
- Periodic reviews
- Refresh planning

### Retirement
- Data sanitization
- Asset decommissioning
- License return
- Disposal/recycling
- Documentation update

## Accountability Mechanisms

### Logging and Monitoring
- Access logs
- Change logs
- Security events
- Performance metrics

### Auditing
- Regular access reviews
- Configuration audits
- Compliance audits
- Security assessments

### Reporting
- Asset inventory reports
- Compliance status
- Security metrics
- Management dashboards

### Enforcement
- Policy violations
- Access revocation
- Disciplinary actions
- Legal consequences

## Third-Party Asset Management

### Vendor Risk Management
- Due diligence before engagement
- Security assessments
- Contractual protections
- Ongoing monitoring
- Exit strategy

### Cloud Asset Management
- Cloud service inventory
- Data location tracking
- Compliance verification
- Cost management
- Shadow IT discovery

## Key Takeaways

✅ Clear ownership ensures accountability  
✅ Asset inventory is foundation of security  
✅ Change management prevents security issues  
✅ Asset lifecycle management protects throughout life  
✅ Regular audits verify compliance`,
          order: 2,
          estimatedMinutes: 20,
          difficulty: 'intermediate'
        },
        {
          title: 'Privacy Protection Mechanisms',
          description: 'Learn techniques to protect personal information and maintain privacy.',
          content: `# Privacy Protection Mechanisms

## Privacy vs. Security

**Privacy**: Controlling how personal information is collected, used, and shared

**Security**: Protecting information from unauthorized access, use, or destruction

**Relationship**: Security enables privacy, but privacy requires more than just security

## Personal Information Types

### Personally Identifiable Information (PII)
Information that identifies an individual:
- Name, address, phone number
- Email address
- Social Security Number
- Driver's license number
- Passport number
- Biometric data (fingerprints, facial recognition)
- IP addresses (in some contexts)

### Sensitive Personal Information (SPI)
PII requiring extra protection:
- Financial information
- Health records
- Genetic data
- Sexual orientation
- Political opinions
- Religious beliefs
- Criminal history

## Privacy Protection Techniques

### Data Minimization
**Principle**: Collect only what's necessary

**Practices**:
- Limit data collection to specific purpose
- Don't collect "just in case"
- Delete when no longer needed
- Question every data field

**Example**: Order form only needs shipping address, not employment history

### Purpose Limitation
**Principle**: Use data only for stated purpose

**Practices**:
- Define purpose before collection
- Don't repurpose data without consent
- Separate data for different purposes
- Document intended uses

**Example**: Email collected for order confirmation shouldn't be used for marketing without consent

### Anonymization
**Definition**: Remove identifying information so data cannot be traced back to individuals

**Techniques**:
1. **Direct Identifiers Removal**
   - Remove names, SSNs, addresses
   - Replace with random IDs

2. **Generalization**
   - Age 34 > Age range 30-39
   - Specific city > State/region
   - Exact salary > Salary band

3. **Suppression**
   - Remove rare values
   - Omit outliers
   - Delete small populations

**Limitation**: Re-identification risk through data linkage

### Pseudonymization
**Definition**: Replace identifiers with pseudonyms while maintaining ability to re-identify

**How it works**:
- Real identifier > Pseudonymous ID
- Mapping table kept separately
- Original data protected
- Analysis done on pseudonymous data

**Example**: Patient 123456789 > Research Subject #X7Y2Z9

**Benefits**:
- Reduces privacy risk
- Enables data utility
- GDPR considers it protective control
- Allows legitimate access when needed

**Use case**: Clinical research where follow-up might be needed

### De-identification
**Definition**: Remove or transform data to prevent identification

**Safe Harbor Method (HIPAA)**:
Remove 18 specific identifiers:
1. Names
2. Geographic subdivisions smaller than state
3. Dates (except year)
4. Phone/fax numbers
5. Email addresses
6. SSNs
7. Medical record numbers
8. Account numbers
9. Certificate/license numbers
10. Vehicle IDs
11. Device IDs
12. URLs
13. IP addresses
14. Biometric identifiers
15. Photos
16. Other unique IDs

**Expert Determination Method**:
Statistical expert confirms very small re-identification risk

### Data Masking
**Definition**: Hide original data with modified content

**Types**:

**Static Data Masking**:
- Permanent replacement in non-production
- Used for development/testing
- One-time transformation

**Dynamic Data Masking**:
- Real-time masking based on user
- Production data masked for unauthorized users
- Original data unchanged

**Masking Techniques**:
- **Substitution**: Replace with realistic fake data
- **Shuffling**: Randomize within column
- **Nulling**: Replace with NULL values
- **Masking**: Partial hiding (****-1234)
- **Encryption**: Cryptographic protection

**Example**: Credit card 4532-1234-5678-9012 > ****-****-****-9012

### Tokenization
**Definition**: Replace sensitive data with non-sensitive token

**How it works**:
1. Original data sent to tokenization system
2. Random token generated
3. Token returned and used in systems
4. Mapping stored in secure token vault
5. Detokenize only when necessary

**Example**: CC# 4532123456789012 > Token: TK-X7Y2Z9M4

**Benefits**:
- Reduces PCI DSS scope
- Protects data in databases
- Allows business operations
- Minimal application changes

### Differential Privacy
**Definition**: Mathematical guarantee that analysis doesn't reveal individual information

**How it works**:
- Add statistical noise to query results
- More queries = more noise required
- Privacy loss budget tracks queries
- Protects against inference attacks

**Example**: Census Bureau uses differential privacy for 2020 Census data

**Use case**: Statistical analysis, machine learning on sensitive data

### Encryption
**At Rest**:
- Full disk encryption
- Database encryption
- File-level encryption

**In Transit**:
- TLS/SSL for web
- VPN for networks
- Encrypted email

**In Use** (Emerging):
- Homomorphic encryption (compute on encrypted data)
- Secure enclaves (hardware protection)

## Privacy by Design Principles

### 1. Proactive not Reactive
Anticipate privacy issues before they occur

### 2. Privacy as Default
Maximum privacy settings out-of-the-box

### 3. Privacy Embedded in Design
Built into technology from the start

### 4. Full Functionality
Positive-sum, not zero-sum (privacy AND functionality)

### 5. End-to-End Security
Protect throughout entire lifecycle

### 6. Visibility and Transparency
Open and clear about practices

### 7. Respect for User Privacy
User-centric approach

## Consent Management

### Types of Consent

**Opt-In**: Must actively agree (GDPR standard)
**Opt-Out**: Automatic unless decline
**Granular**: Separate choices for different purposes
**Implied**: Consent through action
**Express**: Explicit agreement required

### Valid Consent Requirements (GDPR)

✅ **Freely given**: No coercion
✅ **Specific**: Clear purpose stated
✅ **Informed**: Full information provided
✅ **Unambiguous**: Clear affirmative action
✅ **Withdrawable**: Easy to revoke

## Privacy Impact Assessment (PIA)

**When Required**:
- New system or project
- Significant changes
- High privacy risk
- Regulatory requirement

**PIA Steps**:
1. Describe information flows
2. Identify privacy risks
3. Assess compliance
4. Identify solutions
5. Document recommendations
6. Management approval

## Key Regulations

- **GDPR**: EU data protection
- **CCPA**: California privacy
- **PIPEDA**: Canadian privacy
- **LGPD**: Brazilian data protection
- **APPI**: Japanese privacy
- **POPIA**: South African privacy

## Key Takeaways

✅ Privacy requires more than just security  
✅ Data minimization reduces risk  
✅ Multiple techniques available for protection  
✅ Choose techniques based on use case  
✅ Privacy by design is most effective  
✅ Consent must be valid and documented`,
          order: 3,
          estimatedMinutes: 22,
          difficulty: 'intermediate'
        },
        {
          title: 'Data Retention and Destruction',
          description: 'Master policies and procedures for managing data throughout its lifecycle.',
          content: `# Data Retention and Destruction

## Why Data Retention Matters

### Legal and Regulatory Compliance
Many regulations require specific retention periods:
- **Tax records**: 7 years (IRS)
- **Employee records**: Varies by type (EEOC, FLSA)
- **Healthcare**: 6+ years (HIPAA)
- **Financial**: 5-7 years (SOX, SEC)

### Legal Discovery (eDiscovery)
- Documents may be evidence in lawsuits
- Must preserve relevant data
- Destruction during litigation = sanctions

### Business Operations
- Historical reference
- Audit trails
- Customer service
- Analytics and trends

### Risk Management
- Old data = liability
- More data = more breach risk
- Storage costs money
- Privacy regulations limit retention

**Principle**: Keep only as long as needed, no longer

## Data Retention Policy

### Policy Components

**1. Data Categories**
Group data by type and purpose:
- Customer records
- Financial documents
- Employee files
- Communications (email, chat)
- Contracts and agreements
- Audit logs
- Marketing materials
- Research data

**2. Retention Periods**
Specify how long to keep each category:

| Data Type | Retention Period | Reason |
|-----------|-----------------|--------|
| Tax returns | 7 years | IRS requirement |
| W-2 forms | 7 years | Tax law |
| Contracts | 7 years after expiration | Statute of limitations |
| Terminated employee files | 7 years | EEOC requirements |
| Email | 3-7 years (varies) | Business/legal needs |
| Access logs | 90 days - 1 year | Security/forensics |
| Marketing lists | Until opt-out | Business need |
| Backup tapes | 30-90 days | Recovery capability |

**3. Retention Triggers**
When does the clock start?
- Creation date
- Last activity date
- Relationship end date
- Project completion date
- Regulation trigger event

**Example**: Employee file retention starts on termination date, not hire date

**4. Legal Holds**
**Definition**: Suspend normal destruction when litigation is anticipated

**Process**:
1. Legal team issues hold notice
2. IT suspends automated deletion
3. Custodians preserve relevant data
4. Hold remains until litigation concludes
5. Document compliance

**5. Exceptions**
Circumstances requiring longer/shorter retention:
- Ongoing litigation
- Regulatory investigation
- Criminal matter
- Historical value
- Business requirement

**6. Roles and Responsibilities**
- **Legal**: Define retention requirements
- **Compliance**: Monitor adherence
- **Records Manager**: Implement policy
- **IT**: Technical execution
- **Business Units**: Identify records
- **Employees**: Follow procedures

## Data Lifecycle Stages

### 1. Creation/Receipt
- Classify upon creation
- Apply retention category
- Set destruction date

### 2. Active Use
- Normal business access
- Version control
- Regular backups

### 3. Inactive Storage
- Move to archive
- Maintain retention period
- Reduced access
- Lower cost storage

### 4. Disposition Review
- Assess if still needed
- Check for legal holds
- Verify retention period met
- Approve destruction

### 5. Destruction
- Secure disposal method
- Document destruction
- Update records
- Certificate of destruction

## Data Disposal Methods

### Paper Records

**Shredding**
- Cross-cut shredders (minimum)
- Micro-cut for sensitive data
- Industrial shredders for volume
- **Standard**: NIST SP 800-88 recommends particle size ≤ 1mm²

**Pulping**
- Chemical/mechanical breakdown
- Converts to pulp
- Prevents reconstruction
- Good for large volumes

**Burning**
- Complete destruction
- Environmental considerations
- Requires proper facility
- **Risk**: Incomplete combustion

**Best Practice**: Use certified destruction vendor, obtain certificate

### Electronic Media

**Overwriting (Clearing)**
- Write new data over existing
- Multiple passes recommended
- **Single pass**: Usually sufficient for modern drives
- **Tools**: DBAN, Eraser, built-in OS tools

**Degaussing**
- Magnetic field destroys data on magnetic media
- Renders drive unusable
- Effective for HDDs, tapes
- **Limitation**: Doesn't work on SSDs

**Physical Destruction**
- Shredding
- Disintegration
- Pulverization
- Incineration
- Melting

**Method by Media Type**:

| Media Type | Recommended Method |
|------------|-------------------|
| HDD | Degauss + Shred OR Overwrite (7-pass) + Shred |
| SSD | Crypto-erase + Physical destruction |
| Tape | Degauss + Physical destruction |
| CD/DVD | Shred/incinerate |
| USB drive | Physical destruction |
| Mobile device | Factory reset + encryption + physical destruction |

### Cloud Data

**Challenges**:
- Data replication across regions
- Lack of physical control
- Backup retention
- Multi-tenancy

**Best Practices**:
- Contractual destruction requirements
- Cryptographic erasure (destroy keys)
- Verification procedures
- Certificate of destruction
- Review cloud provider's data disposal procedures

## Cryptographic Erasure (Crypto-Shredding)

**Concept**: Encrypt data, then destroy encryption keys

**Process**:
1. Data encrypted with strong key
2. Only key stored, not data
3. To "delete": Destroy the key
4. Data becomes unrecoverable gibberish

**Benefits**:
- Instant effective deletion
- Works for cloud/distributed data
- Doesn't require overwriting
- Handles backups automatically

**Use Cases**:
- Cloud storage
- Database disposal
- SSD/flash media
- Backup tape retirement

## Data Remanence

**Definition**: Residual data after attempted deletion

**Risks**:
- **Deleted files**: Still recoverable from disk
- **Formatted drives**: Data remains until overwritten
- **Slack space**: Unused portions of clusters
- **Bad sectors**: Unreachable but data still there
- **Wear leveling**: SSDs spread writes, old data remains

**Prevention**:
- Use proper sanitization methods
- Verify destruction
- Physical destruction for sensitive data
- Full disk encryption (helps crypto-erasure)

## Records Management System

### Features:
- **Automated retention**: Apply policies automatically
- **Legal hold management**: Suspend deletion
- **Audit trails**: Track all actions
- **Disposition workflows**: Approval processes
- **Compliance reporting**: Demonstrate adherence
- **Search and retrieval**: Find records quickly

### Implementation Steps:
1. Inventory existing records
2. Classify by retention requirements
3. Apply retention rules
4. Configure automated disposition
5. Train users
6. Monitor and audit

## Backup Considerations

### Backup Retention
Balance between:
- **Recovery needs**: How far back to recover?
- **Compliance**: Regulatory minimums
- **Storage costs**: More backups = more cost
- **Security**: More copies = more risk

**Common Strategy**: Grandfather-Father-Son (GFS)
- **Daily** (Son): 7 days
- **Weekly** (Father): 4-5 weeks
- **Monthly** (Grandfather): 12 months
- **Yearly**: 3-7 years (optional)

### Backup Destruction
- Follow same retention policies
- Include in disposal procedures
- Document destruction
- Verify completeness

## Auditing and Compliance

### Audit Activities:
- **Retention policy review**: Annual updates
- **Disposal log review**: Verify destruction
- **Legal hold compliance**: Confirm preservation
- **Access reviews**: Who accessed what
- **Training records**: Employee awareness
- **Vendor compliance**: Third-party destruction

### Documentation:
- Retention schedule
- Disposal records
- Certificates of destruction
- Legal hold notices
- Policy exceptions
- Training materials

## Key Takeaways

✅ Retain data only as long as legally and operationally necessary  
✅ Document retention requirements and follow consistently  
✅ Use appropriate disposal methods for media type  
✅ Verify destruction and obtain certificates  
✅ Legal holds override normal retention  
✅ Automate retention and disposition processes`,
          order: 4,
          estimatedMinutes: 20,
          difficulty: 'advanced'
        },
        {
          title: 'Media and Device Security',
          description: 'Protect physical and digital media from unauthorized access and disclosure.',
          content: `# Media and Device Security

## Types of Media

### Magnetic Media
- **Hard Disk Drives (HDDs)**: Traditional spinning disks
- **Magnetic Tapes**: Backup/archive storage
- **Floppy Disks**: Legacy (rarely used today)

**Risks**: Data persists after deletion, magnetic recovery possible

### Solid State Media
- **Solid State Drives (SSDs)**: Flash-based storage
- **USB Flash Drives**: Portable storage
- **SD/MicroSD Cards**: Mobile device storage
- **NVMe Drives**: High-performance SSDs

**Risks**: Wear leveling makes complete erasure difficult

### Optical Media
- **CDs, DVDs, Blu-ray**: Read-only or writable discs
- **Archival discs**: Long-term storage

**Risks**: Physical damage doesn't guarantee data destruction

### Mobile Devices
- **Smartphones**: Contain extensive personal/business data
- **Tablets**: Similar to smartphones
- **Laptops**: Portable computers
- **Wearables**: Smartwatches, fitness trackers

**Risks**: Loss, theft, unauthorized access

### Paper Media
- **Printed documents**: Still widely used
- **Photographs**: Physical images
- **Forms**: Filled-in documents

**Risks**: Easy to copy, difficult to control distribution

## Media Handling and Storage

### Classification-Based Handling

**Confidential Media**:
- **Storage**: Locked containers, secure facilities
- **Transport**: Secure courier, locked containers, GPS tracking
- **Logging**: Check-in/check-out procedures, access logs
- **Escorts**: Required for sensitive areas
- **Destruction**: Certificate of destruction required

**Private Media**:
- **Storage**: Access-controlled areas
- **Transport**: Standard business mail/courier
- **Logging**: Inventory tracking
- **Destruction**: Secure methods

**Public Media**:
- **Storage**: Standard office areas
- **Transport**: Any method
- **Logging**: Optional
- **Destruction**: Standard disposal

### Physical Security Controls

**Environmental Controls**:
- **Temperature**: Keep within manufacturer specs
- **Humidity**: Prevent corrosion/static
- **Magnetic fields**: Keep HDDs/tapes away from magnets
- **Dust/contaminants**: Clean environment
- **Fire suppression**: Protect from fire/water

**Access Controls**:
- **Locks**: Physical barriers
- **Badges**: Track who enters
- **CCTV**: Monitor activities
- **Alarms**: Detect unauthorized access
- **Guards**: Human oversight

## Mobile Device Security

### Mobile Device Management (MDM)

**Capabilities**:
- **Enrollment**: Register devices
- **Configuration**: Enforce security settings
- **Apps**: Deploy and manage applications
- **Encryption**: Require device/storage encryption
- **Passwords**: Enforce password policies
- **Remote wipe**: Delete data if lost/stolen
- **Location tracking**: Find lost devices
- **Compliance**: Check device health

### Bring Your Own Device (BYOD)

**Risks**:
- Personal apps may be insecure
- Mixing personal and business data
- Device may be shared
- Unknown device security posture
- Lack of control over device

**Controls**:
- **Acceptable Use Policy**: Define rules
- **MDM enrollment**: Require management
- **Containerization**: Separate work/personal data
- **App whitelisting**: Allow only approved apps
- **Network access control**: Verify compliance before access
- **User training**: Educate on risks

**Example policies**:
- Screen lock required (PIN/biometric)
- Encryption mandatory
- OS must be current (no jailbreak/root)
- Anti-malware app required
- Automatic wipe after 10 failed logins

### Lost/Stolen Device Response

**Immediate Actions**:
1. Report to security team
2. Attempt remote locate
3. Remote lock device
4. Display message with contact info
5. Remote wipe if necessary
6. Revoke credentials/certificates
7. Monitor for suspicious activity
8. Update incident log

## Media Sanitization (NIST SP 800-88)

### Sanitization Methods

**Clear (Logical Techniques)**
- **Purpose**: Protect against simple attacks
- **Method**: Overwrite data
- **Use case**: Reuse within organization
- **Example**: Standard delete + overwrite

**Purge (Physical/Logical Techniques)**
- **Purpose**: Protect against lab attack
- **Method**: Degaussing, crypto-erase, enhanced overwrite
- **Use case**: Release outside organization or repurpose
- **Example**: Degauss HDD, then overwrite

**Destroy (Physical Destruction)**
- **Purpose**: Absolute assurance
- **Method**: Shred, disintegrate, pulverize, incinerate, melt
- **Use case**: End of life for high-security media
- **Example**: Shred SSD into particles < 2mm

### Sanitization Decision Factors

**Data Sensitivity**:
- Public: Clear may suffice
- Confidential: Purge recommended
- Top Secret: Destroy required

**Media Type**:
- HDD: Overwrite OR degauss
- SSD: Crypto-erase + destroy
- Mobile device: Factory reset + encryption + destroy
- Paper: Cross-cut shred

**Reuse Scenario**:
- Internal reuse: Clear sufficient
- External release: Purge minimum
- Disposal: Destroy preferred

**Verification**:
- Document method used
- Test sampling (verify no data recoverable)
- Certificate of sanitization

## Data Loss Prevention (DLP)

### Types of DLP

**Network DLP**:
- Monitor network traffic
- Block unauthorized data transmission
- Scan email attachments
- Inspect web uploads

**Endpoint DLP**:
- Monitor file operations
- Block USB drives
- Prevent screenshots
- Control printing
- Encrypt removable media

**Cloud DLP**:
- Scan cloud storage
- Monitor SaaS applications
- Enforce policies in cloud

### DLP Policies

**Content-Based Detection**:
- Keywords (SSN, confidential, trade secret)
- Regular expressions (credit card patterns)
- Data fingerprinting (hashes of sensitive documents)
- Exact data matching (database of known values)

**Context-Based Detection**:
- User identity
- Time of day
- Destination
- File size
- Application used
- Data classification labels

**Actions**:
- **Block**: Prevent transmission
- **Quarantine**: Hold for review
- **Encrypt**: Allow if encrypted
- **Alert**: Notify security team
- **Log**: Record event
- **Coach**: Educate user in real-time

## Removable Media Controls

### USB Device Management

**Whitelist Approach**:
- Allow only approved devices
- Register devices by serial number
- Require encryption for approved devices

**Blacklist Approach**:
- Block specific device types
- Allow others by default

**Encryption Requirements**:
- Require BitLocker To Go
- Approve only encrypted USBs
- Auto-encrypt on first use

**Monitoring**:
- Log all USB insertions
- Track files copied
- Alert on policy violations
- Audit logs regularly

### External Hard Drive Security

**Policies**:
- Require approval before use
- Mandatory encryption
- Virus scan before use
- Secure disposal when retired

**Use cases**:
- Backups (encrypted)
- Data transfer (encrypted)
- Archiving (encrypted, logged)

## Cloud Storage Security

### Risks:
- Unauthorized sharing
- Data leakage
- Account compromise
- Lack of visibility

### Controls:
- **Cloud Access Security Broker (CASB)**: Visibility and control
- **Sanctioned services**: Approved cloud storage only
- **Encryption**: Encrypt before upload
- **DLP**: Scan cloud uploads
- **Access reviews**: Periodic audits
- **MFA**: Require multi-factor authentication

## Media Transportation

### Courier Services

**Requirements**:
- Use approved couriers only
- Tamper-evident packaging
- Chain of custody documentation
- Insurance for value
- Tracking throughout transit
- Recipient verification

**Sensitive Data**:
- Encryption mandatory (in addition to physical security)
- Two-person control
- GPS tracking
- Armored transport (for extremely sensitive)

### Mailing

**Standard Mail**: Public data only
**Registered/Certified Mail**: Tracking and signature
**Courier**: Higher security, tracking
**Personal Delivery**: Most secure

### International Transport

**Additional Considerations**:
- Customs inspections (may open packages)
- Export/import controls
- Encryption regulations
- Data sovereignty laws
- Border searches (devices may be imaged)

**Recommendations**:
- Use encrypted cloud transfer instead
- Provide clean devices (download data upon arrival)
- Use VPN to access data remotely
- Document legal compliance

## Key Takeaways

✅ Media security extends beyond just data encryption  
✅ Physical controls are as important as logical controls  
✅ Proper sanitization method depends on media type and sensitivity  
✅ Mobile devices require comprehensive MDM solutions  
✅ DLP prevents unauthorized data exfiltration  
✅ Document all media handling and disposal activities`,
          order: 5,
          estimatedMinutes: 25,
          difficulty: 'advanced'
        }
      ];

      for (const lessonData of domain2Lessons) {
        const existingLesson = await prisma.lesson.findFirst({
          where: {
            domainId: assetSecurityDomain.id,
            title: lessonData.title
          }
        });
        
        if (existingLesson) {
          await prisma.lesson.update({
            where: { id: existingLesson.id },
            data: lessonData
          });
          console.log(`✅ Lesson updated: ${lessonData.title}`);
        } else {
          await prisma.lesson.create({
            data: {
              ...lessonData,
              domainId: assetSecurityDomain.id
            }
          });
          console.log(`✅ Lesson created: ${lessonData.title}`);
        }
      }
    }

    // ==========================================
    // DOMAIN 3: Security Architecture and Engineering
    // ==========================================
    const secArchDomain = await prisma.domain.findFirst({
      where: { name: 'Security Architecture and Engineering' }
    });

    if (secArchDomain) {
      await prisma.domain.update({
        where: { id: secArchDomain.id },
        data: { isActive: true }
      });

      const domain3Lessons = [
        {
          title: 'Security Models and Frameworks',
          description: 'Master foundational security models including Bell-LaPadula, Biba, and Clark-Wilson.',
          content: `# Security Models and Frameworks

## What are Security Models?

Security models are formal representations of security policies that describe rules for accessing resources. They provide a theoretical foundation for implementing secure systems.

## Access Control Models

### Bell-LaPadula Model (Confidentiality)

**Primary Goal**: Protect confidentiality (prevent unauthorized disclosure)

**Key Principles**:
- **No Read Up (Simple Security)**: Subject cannot read data at a higher classification
- **No Write Down (*-property)**: Subject cannot write to lower classification  
- **Strong *-property**: Read and write at same level only

**Example**:
- Secret user can read Secret/Confidential/Unclassified
- Secret user CANNOT read Top Secret
- Secret user CANNOT write to Confidential (prevents leakage)

**Use Case**: Military and government systems

### Biba Model (Integrity)

**Primary Goal**: Protect integrity (prevent unauthorized modification)

**Key Principles**:
- **No Read Down**: Don't read from lower integrity (contamination)
- **No Write Up**: Don't write to higher integrity (corruption)

**Example**:
- High-integrity financial data
- Low-integrity user input
- Prevents untrusted input from corrupting trusted data

**Use Case**: Commercial systems, financial applications

### Clark-Wilson Model (Commercial Integrity)

**Focus**: Well-formed transactions and separation of duties

**Key Concepts**:
- **Constrained Data Items (CDIs)**: Protected data
- **Unconstrained Data Items (UDIs)**: Unprotected data
- **Transformation Procedures (TPs)**: Allowed operations
- **Integrity Verification Procedures (IVPs)**: Verify integrity

**Principles**:
- Users can only access data through specific programs
- Separation of duties enforced
- Audit trails maintained

**Example**: Banking system where tellers use specific applications to transfer money (can't directly modify database)

## State Machine Models

**Concept**: System moves between secure states. If all states are secure, system is secure.

**Properties**:
- Current state determines allowed transitions
- System begins in secure state
- All transitions maintain security

**Application**: Used in firewalls, secure operating systems

## Information Flow Models

**Purpose**: Track how information flows between security levels

**Lattice-Based Access Control**:
- Information can flow upward (to higher classification)
- Information cannot flow downward (prevents leakage)
- Combines confidentiality and integrity

**Example**: Data can flow from Unclassified > Secret > Top Secret, but not reverse

## Non-Interference Model

**Concept**: Actions at high security levels don't interfere with low levels

**Goal**: Prevent covert channels and information leakage

**Example**: Top Secret user's actions shouldn't be observable to Unclassified users

## Take-Grant Model

**Focus**: Delegation of rights

**Operations**:
- **Take**: Acquire rights from another subject
- **Grant**: Give rights to another subject  
- **Create**: Create new objects/subjects
- **Remove**: Delete rights

**Use Case**: Distributed systems, delegation scenarios

## Brewer-Nash Model (Chinese Wall)

**Purpose**: Prevent conflicts of interest

**Principle**: Once you access data from Company A, you're blocked from Company B's data if they're competitors

**Example**: Investment bank employees can't access competing clients' information simultaneously

**Use Case**: Legal, financial, consulting firms

## Security Architecture Principles

### Defense in Depth (Layered Security)

Multiple layers of security controls:
1. Network perimeter (firewall)
2. Network segmentation (VLANs)
3. Host security (antivirus)
4. Application security (WAF)
5. Data security (encryption)

### Least Privilege

Users/processes receive minimum access needed for their function.

### Separation of Duties

Critical tasks divided among multiple people:
- Prevents fraud
- Reduces insider threat
- Requires collusion for abuse

**Example**: One person requests payment, another approves it

### Fail-Safe/Fail-Secure

**Fail-Safe**: System fails to safe state (open doors in fire)
**Fail-Secure**: System fails to secure state (locked doors during power loss)

### Keep It Simple (Simplicity)

Complex systems are harder to secure and verify. Simplicity reduces attack surface.

## Evaluation Criteria

### Common Criteria (ISO 15408)

International standard for evaluating security of IT products.

**Evaluation Assurance Levels (EAL)**:
- EAL1: Functionally tested
- EAL2: Structurally tested
- EAL3: Methodically tested
- EAL4: Methodically designed, tested (common for commercial)
- EAL5: Semi-formally designed
- EAL6: Semi-formally verified
- EAL7: Formally verified (highest assurance)

### TCSEC (Trusted Computer System Evaluation Criteria - Orange Book)

Historical U.S. DoD standard (replaced by Common Criteria):
- D: Minimal protection
- C1/C2: Discretionary protection
- B1/B2/B3: Mandatory protection
- A1: Verified protection

## Key Takeaways

✅ **Bell-LaPadula** protects confidentiality (no read up, no write down)
✅ **Biba** protects integrity (no read down, no write up)
✅ **Clark-Wilson** enforces commercial integrity with well-formed transactions
✅ **Defense in Depth** uses multiple layers of security
✅ **Separation of Duties** prevents single-point-of-failure for critical operations
✅ **Common Criteria** provides international security evaluation framework`,
          order: 1,
          estimatedMinutes: 20,
          difficulty: 'advanced'
        },
        {
          title: 'Secure Design Principles',
          description: 'Learn how to design secure systems from the ground up using proven principles.',
          content: `# Secure Design Principles

## Fundamental Design Principles

### 1. Economy of Mechanism (Keep It Simple)

**Principle**: Simple designs are easier to understand, implement, and verify.

**Why**: Complex systems have more potential vulnerabilities and are harder to audit.

**Example**:
- ❌ Complex authentication with 10 different methods
- ✅ Simple MFA with strong password + authenticator app

### 2. Fail-Safe Defaults (Deny by Default)

**Principle**: Default configuration should be secure. Access granted explicitly, not implicitly.

**Why**: Misconfiguration is a leading cause of breaches.

**Example**:
- Default firewall rule: DENY ALL
- Users/ports explicitly allowed
- Database accounts disabled by default

### 3. Complete Mediation

**Principle**: Every access request must be checked against access control mechanism.

**Why**: Prevents unauthorized access through cached credentials or session replay.

**Example**:
- Check permissions on EVERY file access
- Don't cache authorization decisions
- Re-validate session tokens regularly

### 4. Open Design (No Security Through Obscurity)

**Principle**: Security shouldn't depend on secrecy of design. Assume attackers know the system.

**Why**: Hidden designs will eventually be discovered. Public scrutiny finds vulnerabilities.

**Example**:
- Encryption algorithms (AES) are public but remain secure
- Security lies in keys, not algorithm secrecy
- Open source code can be audited by community

**Note**: This doesn't mean publish passwords! Keys/secrets remain secret, but algorithms/designs can be public.

### 5. Separation of Privilege

**Principle**: Multiple conditions must be met for access (defense in depth).

**Why**: Single point of failure is risky.

**Example**:
- Bank vault requires two keys held by different people
- Nuclear launch requires two-person rule
- High-value transactions need approval from multiple managers

### 6. Least Privilege

**Principle**: Every program/user operates with minimum privileges necessary.

**Why**: Limits damage from compromised accounts or vulnerable software.

**Example**:
- Web server runs as non-root user
- Database accounts have specific permissions (SELECT only, not DROP)
- Users don't have admin rights for daily tasks

### 7. Least Common Mechanism (Isolation)

**Principle**: Minimize shared resources between users/processes.

**Why**: Shared resources create covert channels and interference.

**Example**:
- Separate databases for different customers (vs. shared DB)
- Container isolation in microservices
- Separate network segments for different security zones

### 8. Psychological Acceptability (Usability)

**Principle**: Security mechanisms shouldn't make system harder to use.

**Why**: If security is inconvenient, users will circumvent it.

**Example**:
- ❌ Complex 20-character password changed weekly (users write it down)
- ✅ Strong password + biometric/MFA (convenient and secure)
- Single Sign-On (SSO) reduces password fatigue

### 9. Weakest Link

**Principle**: Attackers target the weakest component.

**Why**: Chain is only as strong as weakest link.

**Example**:
- Strong network security but weak physical security (attacker walks in)
- Encrypted data but unencrypted backups
- Technical controls but no employee training (phishing)

### 10. Defense in Depth (Layered Security)

**Principle**: Multiple layers of security controls.

**Why**: If one layer fails, others provide protection.

**Layers**:
1. Physical: Locks, guards, cameras
2. Network: Firewall, IDS/IPS, segmentation
3. Host: Antivirus, patching, hardening
4. Application: Input validation, authentication
5. Data: Encryption, access controls

**Example**:
- Perimeter firewall
- DMZ for public servers
- Internal firewall
- Host-based firewall
- Application-level authentication
- Database encryption

### 11. Single Point of Failure

**Principle**: Avoid systems where one component's failure breaks everything.

**Why**: Reduces availability and increases risk.

**Solutions**:
- Redundancy (multiple servers)
- Failover mechanisms
- Load balancing
- Geographic distribution

**Example**:
- ❌ Single authentication server (goes down = no one can log in)
- ✅ Clustered authentication servers with failover

## Secure Software Architecture

### Modularity

Break system into independent, well-defined modules:
- **Benefits**: Easier to secure, test, and update individual modules
- **Security**: Contain breaches to single module
- **Example**: Microservices vs. monolithic application

### Abstraction

Hide complexity behind simple interfaces:
- **Benefits**: Reduces errors, enforces security policies
- **Example**: Database abstraction layer prevents SQL injection

### Encapsulation

Bundle data with methods that operate on it:
- **Benefits**: Protects internal state, enforces access rules
- **Example**: Object-oriented programming with private variables

### Information Hiding

Expose only what's necessary:
- **Benefits**: Reduces attack surface
- **Example**: API exposes specific functions, not entire codebase

## Secure by Default

Systems should be secure out-of-the-box:

**Security by Default Checklist**:
- ✅ Unnecessary services disabled
- ✅ Default passwords changed/removed
- ✅ Minimum features enabled
- ✅ Least privilege configured
- ✅ Logging enabled
- ✅ Secure protocols used (HTTPS, not HTTP)

## Zero Trust Architecture

**Principle**: "Never trust, always verify"

**Core Concepts**:
- Assume breach has occurred
- Verify every request, every time
- Minimize trust zones
- Micro-segmentation
- Continuous monitoring

**Implementation**:
1. Identity verification (MFA)
2. Device verification (posture assessment)
3. Least privilege access
4. Micro-segmentation
5. Monitor all traffic

## Privacy by Design

**Principles** (from Ann Cavoukian):
1. Proactive not reactive
2. Privacy as default setting
3. Privacy embedded into design
4. Full functionality (positive-sum)
5. End-to-end security
6. Visibility and transparency
7. Respect for user privacy

## Secure Development Lifecycle (SDL)

Integrate security throughout development:

1. **Requirements**: Define security requirements
2. **Design**: Threat modeling, secure architecture
3. **Implementation**: Secure coding practices
4. **Testing**: Security testing, penetration testing
5. **Deployment**: Secure configuration
6. **Maintenance**: Patching, monitoring

## Key Takeaways

✅ **Simplicity** is key to security (Economy of Mechanism)
✅ **Fail-Safe Defaults** - deny by default, allow explicitly
✅ **Complete Mediation** - check every access request
✅ **Open Design** - don't rely on obscurity
✅ **Least Privilege** - minimum access necessary
✅ **Defense in Depth** - multiple layers of security
✅ **Zero Trust** - never trust, always verify
✅ **Security by Default** - systems secure out-of-the-box`,
          order: 2,
          estimatedMinutes: 22,
          difficulty: 'advanced'
        },
        {
          title: 'Cryptography Fundamentals',
          description: 'Understand encryption, hashing, and cryptographic protocols for secure communications.',
          content: `# Cryptography Fundamentals

## What is Cryptography?

**Cryptography** is the practice of securing information by transforming it into an unreadable format (ciphertext) that can only be read by those possessing the secret key.

**Goals (CIA+)**:
- **Confidentiality**: Only authorized parties can read
- **Integrity**: Detect if data has been modified
- **Authentication**: Verify identity of sender
- **Non-repudiation**: Sender cannot deny sending message

## Symmetric Encryption (Secret Key)

**Concept**: Same key encrypts and decrypts data.

**Pros**:
- ⚡ Fast (suitable for large data)
- 💪 Strong security with proper key size

**Cons**:
- 🔑 Key distribution problem (how to share key securely?)
- 📊 Key management (n² keys for n users)

### Common Symmetric Algorithms

**AES (Advanced Encryption Standard)**
- Most widely used symmetric algorithm
- Key sizes: 128, 192, 256 bits
- Block cipher (operates on 128-bit blocks)
- **Use cases**: Disk encryption, VPNs, Wi-Fi (WPA2/WPA3)

**DES (Data Encryption Standard)** - OBSOLETE
- 56-bit key (too short, can be brute-forced)
- Replaced by AES
- **Historical only, don't use**

**3DES (Triple DES)**
- Applies DES three times
- 168-bit effective security
- Slower than AES
- **Legacy systems only, migrate to AES**

**Blowfish/Twofish**
- Blowfish: Older, 64-bit blocks
- Twofish: AES finalist, 128-bit blocks
- **Use case**: Some legacy applications

**ChaCha20**
- Stream cipher (operates on continuous stream)
- Fast on mobile devices
- **Use case**: Mobile apps, TLS alternative to AES

### Block Cipher Modes of Operation

**ECB (Electronic Codebook)** - INSECURE
- Each block encrypted independently
- Same plaintext > same ciphertext (pattern leakage)
- ❌ **Never use in production**

**CBC (Cipher Block Chaining)**
- Each block XORed with previous ciphertext
- Requires Initialization Vector (IV)
- ✅ More secure than ECB
- **Use case**: Disk encryption (with proper IV)

**GCM (Galois/Counter Mode)**
- Authenticated encryption (confidentiality + integrity)
- Parallel processing (fast)
- ✅ **Recommended for most applications**
- **Use case**: TLS 1.3, VPNs

**CTR (Counter Mode)**
- Stream cipher mode
- Can be parallelized
- **Use case**: High-speed network encryption

## Asymmetric Encryption (Public Key)

**Concept**: Two keys - public key encrypts, private key decrypts.

**Public Key**: Can be shared openly
**Private Key**: Must be kept secret

**Pros**:
- 🔑 Solves key distribution problem
- 🔐 Enables digital signatures
- 📝 Supports non-repudiation

**Cons**:
- 🐌 Slow (1000x slower than symmetric)
- 📏 Limited message size

### Common Asymmetric Algorithms

**RSA (Rivest-Shamir-Adleman)**
- Most widely used asymmetric algorithm
- Key sizes: 2048, 3072, 4096 bits (2048 minimum today)
- **Use cases**: Digital signatures, key exchange, SSL/TLS

**ECC (Elliptic Curve Cryptography)**
- Smaller keys with equivalent security
- 256-bit ECC ≈ 3072-bit RSA
- Faster and more efficient
- **Use cases**: Mobile devices, IoT, Bitcoin

**Diffie-Hellman (DH)**
- Key exchange protocol
- Allows two parties to establish shared secret over public channel
- **Use case**: TLS handshake, VPN key exchange

**DSA (Digital Signature Algorithm)**
- Used for digital signatures only (not encryption)
- Government standard
- **Use case**: Document signing, software validation

**ElGamal**
- Based on Diffie-Hellman
- Used in PGP
- **Use case**: Email encryption

## Hashing (One-Way Functions)

**Concept**: Transform data into fixed-size output that cannot be reversed.

**Properties**:
- ✅ Deterministic (same input > same hash)
- ✅ Fast to compute
- ✅ One-way (cannot derive input from hash)
- ✅ Collision-resistant (hard to find two inputs with same hash)
- ✅ Avalanche effect (small change > completely different hash)

### Common Hash Functions

**SHA-2 Family** (Secure Hash Algorithm)
- **SHA-256**: 256-bit output, widely used
- **SHA-512**: 512-bit output, more secure
- ✅ **Recommended for current use**
- **Use cases**: Password storage (with salt), digital signatures, blockchain

**SHA-3**
- Latest SHA standard (2015)
- Different design than SHA-2
- **Use case**: Future-proofing, when SHA-2 becomes vulnerable

**MD5 (Message Digest 5)** - INSECURE
- 128-bit output
- ❌ **Broken - collisions found**
- **Don't use for security**

**SHA-1** - DEPRECATED
- 160-bit output
- ❌ **Collisions found (2017)**
- **Migrate away from SHA-1**

**HMAC (Hash-based Message Authentication Code)**
- Combines hash with secret key
- Provides integrity AND authentication
- **Use case**: API authentication, message integrity

### Password Hashing (Special Requirements)

Regular hashing is too fast for passwords. Need slow algorithms to resist brute-force.

**bcrypt**
- Adaptive (can increase cost factor)
- Salt built-in
- ✅ **Recommended**

**scrypt**
- Memory-hard (resists GPU/ASIC attacks)
- ✅ **Recommended**

**Argon2**
- Winner of Password Hashing Competition (2015)
- Memory-hard, configurable
- ✅ **Best choice for new applications**

**PBKDF2**
- Older standard
- Still acceptable with high iteration count
- **Use case**: Legacy systems, FIPS compliance

## Digital Signatures

**Purpose**: Verify authenticity and integrity of message.

**Process**:
1. Hash the message
2. Encrypt hash with sender's private key (signature)
3. Attach signature to message
4. Receiver decrypts signature with sender's public key
5. Receiver hashes message and compares with decrypted hash

**Properties**:
- **Authentication**: Proves sender identity
- **Integrity**: Detects tampering
- **Non-repudiation**: Sender cannot deny signing

**Use cases**:
- Software updates (verify publisher)
- Email signing (S/MIME, PGP)
- Document signing (DocuSign, Adobe Sign)
- Code signing (validate developers)

## Key Management

### Key Generation

- Use cryptographically secure random number generators (CSPRNGs)
- Never use predictable keys
- Sufficient key length (AES-256, RSA-2048+)

### Key Distribution

**Symmetric Keys**:
- Pre-shared keys (manual distribution)
- Key exchange protocols (Diffie-Hellman)
- Public key encryption (encrypt symmetric key with RSA)

**Public Keys**:
- Public Key Infrastructure (PKI)
- Certificate Authorities (CAs)
- Web of Trust (PGP)

### Key Storage

- Hardware Security Modules (HSMs)
- Key Management Services (cloud KMS)
- Encrypted key vaults
- Never hardcode keys in source code

### Key Rotation

- Regular key rotation (annually or after breach)
- Maintain ability to decrypt old data
- Plan for crypto-agility (able to change algorithms)

### Key Destruction

- Secure deletion when no longer needed
- Overwrite memory
- Physical destruction for hardware keys

## Public Key Infrastructure (PKI)

**Components**:

**Certificate Authority (CA)**
- Issues digital certificates
- Vouches for identity
- Examples: DigiCert, Let's Encrypt, internal CA

**Registration Authority (RA)**
- Verifies identity before certificate issuance
- Acts as intermediary to CA

**Certificate Repository**
- Stores and distributes certificates
- Publicly accessible

**Certificate Revocation List (CRL)**
- List of revoked certificates
- Checked before trusting certificate

**OCSP (Online Certificate Status Protocol)**
- Real-time certificate validation
- Alternative to CRL (more efficient)

**X.509 Certificates**
- Standard format for digital certificates
- Contains public key, identity, validity period, CA signature
- Used in HTTPS/TLS

### Certificate Validation

1. Check certificate validity period
2. Verify CA signature
3. Check certificate hasn't been revoked (CRL/OCSP)
4. Verify certificate chain up to trusted root CA
5. Confirm certificate matches domain/entity

## Transport Layer Security (TLS)

**Purpose**: Secure communications over networks.

**TLS Handshake**:
1. Client Hello (supported ciphers, TLS version)
2. Server Hello (selected cipher, certificate)
3. Key Exchange (Diffie-Hellman or RSA)
4. Finished (switch to encrypted communication)

**TLS Versions**:
- TLS 1.0/1.1 - DEPRECATED
- TLS 1.2 - Current standard (still widely used)
- TLS 1.3 - Latest (faster, more secure)

**Use in Applications**:
- HTTPS (web browsing)
- SMTPS (secure email)
- FTPS (secure file transfer)
- VPNs (OpenVPN, etc.)

## Key Takeaways

✅ **Symmetric encryption** (AES) for speed and bulk data
✅ **Asymmetric encryption** (RSA/ECC) for key exchange and digital signatures
✅ **Hashing** (SHA-256) for integrity verification
✅ **Password hashing** requires slow algorithms (bcrypt, Argon2)
✅ **Digital signatures** provide authentication and non-repudiation
✅ **PKI** enables trust through Certificate Authorities
✅ **TLS 1.3** is the current standard for secure communications
✅ **Key management** is critical - generate, store, rotate, and destroy keys properly`,
          order: 3,
          estimatedMinutes: 25,
          difficulty: 'advanced'
        }
      ];

      for (const lessonData of domain3Lessons) {
        const existingLesson = await prisma.lesson.findFirst({
          where: {
            title: lessonData.title,
            domainId: secArchDomain.id
          }
        });
        if (!existingLesson) {
          await prisma.lesson.create({
            data: {
              ...lessonData,
              domainId: secArchDomain.id
            }
          });
          console.log(`✅ Lesson created: ${lessonData.title}`);
        }
      }
    }

    // ==========================================
    // DOMAIN 4: Communication and Network Security
    // ==========================================
    const commNetDomain = await prisma.domain.findFirst({
      where: { name: 'Communication and Network Security' }
    });

    if (commNetDomain) {
      await prisma.domain.update({
        where: { id: commNetDomain.id },
        data: { isActive: true }
      });

      const domain4Lessons = [
        {
          title: 'OSI Model and Network Protocols',
          description: 'Master the OSI model and understand how network protocols work at each layer.',
          content: `# OSI Model and Network Protocols

## The OSI Model

The **Open Systems Interconnection (OSI) model** is a conceptual framework that standardizes network communication functions into seven layers.

### Why OSI Matters for Security

Each layer has unique vulnerabilities and requires specific security controls. Understanding OSI helps you:
- Identify where attacks occur
- Choose appropriate security controls
- Troubleshoot network issues
- Design secure networks

## The Seven Layers

### Layer 7: Application Layer

**Function**: User-facing protocols and applications

**Protocols**:
- **HTTP/HTTPS**: Web browsing
- **SMTP/POP3/IMAP**: Email
- **FTP/SFTP**: File transfer
- **DNS**: Domain name resolution
- **DHCP**: IP address assignment
- **SSH**: Secure remote access
- **Telnet**: Remote access (insecure - don't use)

**Security Threats**:
- SQL injection
- Cross-site scripting (XSS)
- Phishing attacks
- Malware downloads
- DNS poisoning

**Security Controls**:
- Web Application Firewalls (WAF)
- Input validation
- Authentication and authorization
- Secure coding practices
- HTTPS/TLS encryption
- DNSSEC (secure DNS)

### Layer 6: Presentation Layer

**Function**: Data formatting, encryption, compression

**Responsibilities**:
- Data translation (ASCII ↔ EBCDIC)
- Encryption/decryption
- Compression/decompression
- Character encoding

**Formats**:
- JPEG, GIF, PNG (images)
- MPEG, AVI (video)
- SSL/TLS (encryption)

**Security Threats**:
- Man-in-the-middle attacks
- Encryption downgrade attacks
- Malformed data attacks

**Security Controls**:
- Strong encryption (TLS 1.3)
- Certificate validation
- Secure coding (handle format errors)

### Layer 5: Session Layer

**Function**: Establishes, maintains, and terminates sessions

**Responsibilities**:
- Session establishment
- Authentication
- Session management
- Checkpointing and recovery

**Protocols**:
- NetBIOS
- RPC (Remote Procedure Call)
- SQL sessions
- NFS (Network File System)

**Security Threats**:
- Session hijacking
- Session fixation
- Man-in-the-middle attacks

**Security Controls**:
- Strong session tokens
- Session timeouts
- Secure session IDs
- Re-authentication for sensitive actions

### Layer 4: Transport Layer

**Function**: End-to-end data transfer, reliability, flow control

**Protocols**:

**TCP (Transmission Control Protocol)**
- Connection-oriented
- Reliable delivery (acknowledges packets)
- Flow control
- Error checking
- Used by HTTP, FTP, SSH, email

**UDP (User Datagram Protocol)**
- Connectionless
- Fast but unreliable (no acknowledgment)
- No error checking
- Used by DNS, DHCP, VoIP, streaming media

**Security Threats**:
- SYN flood attacks (DoS)
- TCP hijacking
- Port scanning
- UDP flooding

**Security Controls**:
- Firewalls (filter ports)
- SYN cookies (prevent SYN floods)
- Rate limiting
- TLS/SSL encryption
- Close unused ports

### Layer 3: Network Layer

**Function**: Routing and logical addressing (IP addresses)

**Protocols**:
- **IP (Internet Protocol)**: IPv4, IPv6
- **ICMP**: Ping, traceroute, error messages
- **IPsec**: Secure IP communications
- **Routing protocols**: OSPF, BGP, RIP

**Security Threats**:
- IP spoofing
- ICMP flooding (Smurf attack)
- Routing attacks (BGP hijacking)
- DoS/DDoS attacks

**Security Controls**:
- Access Control Lists (ACLs)
- IPsec (encryption and authentication)
- Anti-spoofing rules
- Network segmentation
- Intrusion Detection/Prevention Systems

### Layer 2: Data Link Layer

**Function**: Physical addressing (MAC addresses), frame formation

**Protocols**:
- **Ethernet** (802.3)
- **Wi-Fi** (802.11)
- **PPP** (Point-to-Point Protocol)
- **Switches** and **bridges** operate here

**Addressing**:
- MAC addresses (48-bit hardware addresses)
- Format: 00:1A:2B:3C:4D:5E

**Security Threats**:
- MAC spoofing
- ARP poisoning/spoofing
- VLAN hopping
- CAM table overflow
- Rogue access points

**Security Controls**:
- Port security (MAC filtering)
- 802.1X authentication
- VLAN segmentation
- Dynamic ARP Inspection (DAI)
- DHCP snooping
- Private VLANs

### Layer 1: Physical Layer

**Function**: Transmits raw bits over physical medium

**Components**:
- Cables (fiber, copper)
- Hubs
- Repeaters
- Network interface cards (NICs)
- Wireless signals

**Security Threats**:
- Wiretapping
- Cable cutting
- Electromagnetic eavesdropping (TEMPEST)
- Physical access to devices

**Security Controls**:
- Physical security (locked rooms, cabinets)
- Fiber optic cables (harder to tap)
- Faraday cages (prevent EM eavesdropping)
- Cable shielding
- Secure disposal of hardware

## TCP/IP Model

The **TCP/IP model** is a simpler, practical model with 4 layers:

| TCP/IP Layer | OSI Equivalent | Examples |
|--------------|----------------|----------|
| Application | Layers 5-7 | HTTP, FTP, SSH, DNS |
| Transport | Layer 4 | TCP, UDP |
| Internet | Layer 3 | IP, ICMP, IPsec |
| Network Access | Layers 1-2 | Ethernet, Wi-Fi |

**Note**: TCP/IP is what's actually implemented on the internet. OSI is more of a teaching model.

## Common Port Numbers

**Well-Known Ports (0-1023)**:
- **20/21**: FTP (File Transfer Protocol)
- **22**: SSH (Secure Shell)
- **23**: Telnet (insecure - don't use)
- **25**: SMTP (Email sending)
- **53**: DNS (Domain Name System)
- **67/68**: DHCP (IP address assignment)
- **80**: HTTP (Web traffic)
- **110**: POP3 (Email retrieval)
- **143**: IMAP (Email retrieval)
- **443**: HTTPS (Secure web traffic)
- **445**: SMB (File sharing - often exploited)
- **3389**: RDP (Remote Desktop Protocol)

**Registered Ports (1024-49151)**:
- **3306**: MySQL database
- **5432**: PostgreSQL database
- **8080**: Alternative HTTP
- **8443**: Alternative HTTPS

## IPv4 vs IPv6

### IPv4
- 32-bit addresses (e.g., 192.168.1.1)
- ~4.3 billion addresses (exhausted)
- NAT extends usability
- Well-understood security

### IPv6
- 128-bit addresses (e.g., 2001:0db8:85a3:0000:0000:8a2e:0370:7334)
- 340 undecillion addresses (practically unlimited)
- No NAT needed (every device can have public IP)
- IPsec built-in (mandatory in standard)
- New security considerations (discovery protocols, neighbor discovery attacks)

## Network Segmentation

**Purpose**: Divide network into isolated segments to contain breaches.

### VLANs (Virtual LANs)
- Logically separate networks on same physical switch
- Reduces broadcast domains
- Improves security and performance

**Example**:
- VLAN 10: Servers
- VLAN 20: Workstations
- VLAN 30: Guest Wi-Fi

### DMZ (Demilitarized Zone)
- Semi-trusted zone between internal network and internet
- Hosts public-facing servers
- Protected by two firewalls (external and internal)

**Components in DMZ**:
- Web servers
- Email servers
- DNS servers
- FTP servers

### Network Zones
- **Public Zone**: Internet-facing (no trust)
- **DMZ**: Semi-trusted (public services)
- **Internal Zone**: Trusted (employee workstations)
- **Secure Zone**: Highly trusted (critical systems, databases)

## Key Takeaways

✅ **OSI Model** has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application
✅ **TCP** is reliable and connection-oriented; **UDP** is fast but unreliable
✅ **Layer 3 (IP)** handles routing; **Layer 4 (TCP/UDP)** handles end-to-end communication
✅ **Firewalls** can filter at multiple layers
✅ **Network segmentation** (VLANs, DMZ) contains breaches
✅ **Port security** - close unused ports, use firewalls
✅ **IPv6** provides more addresses and built-in IPsec`,
          order: 1,
          estimatedMinutes: 20,
          difficulty: 'intermediate'
        },
        {
          title: 'Network Attacks and Defenses',
          description: 'Learn about common network attacks and how to defend against them.',
          content: `# Network Attacks and Defenses

## Reconnaissance Attacks

**Purpose**: Gather information about target before attacking.

### Port Scanning

**Description**: Probe target to find open ports and services.

**Tools**:
- Nmap (most popular)
- Masscan (ultra-fast)
- Zenmap (Nmap GUI)

**Scan Types**:
- **TCP Connect Scan**: Full 3-way handshake (noisy, easy to detect)
- **SYN Scan (Half-open)**: SYN > SYN-ACK > RST (stealthier)
- **FIN/NULL/Xmas Scans**: Unusual flag combinations to evade detection
- **UDP Scan**: Checks for open UDP ports (slower, unreliable)

**Defense**:
- Close unnecessary ports
- Use firewall to filter scans
- Intrusion Detection Systems (IDS) to alert on scans
- Port knocking (hide services)

### Network Mapping

**Techniques**:
- Ping sweeps (find active hosts)
- Traceroute (discover network topology)
- OS fingerprinting (identify operating systems)

**Defense**:
- Disable ICMP (prevents ping sweeps)
- Network segmentation (limit attacker's view)
- Honeypots (misdirect attackers)

### Vulnerability Scanning

**Tools**:
- Nessus
- OpenVAS
- Qualys

**Defense**:
- Keep systems patched
- Vulnerability management program
- Scan your own network first

## DoS and DDoS Attacks

**DoS (Denial of Service)**: Overwhelm target to make it unavailable.

**DDoS (Distributed Denial of Service)**: DoS attack from multiple sources (botnets).

### Types of DoS Attacks

**Volumetric Attacks** (consume bandwidth):

**UDP Flood**
- Send massive amounts of UDP packets
- Target can't process legitimate traffic

**ICMP Flood (Ping Flood)**
- Overwhelm target with ping requests

**Smurf Attack**
- Spoof victim's IP as source
- Send ICMP echo request to broadcast address
- All hosts reply to victim

**Amplification Attacks**
- Small request > large response
- Examples: DNS amplification, NTP amplification
- Attacker spoofs victim's IP
- Victim receives amplified responses

**Protocol Attacks** (exploit protocol weaknesses):

**SYN Flood**
- Send SYN packets but never complete handshake
- Fills up connection table on server
- Legitimate users can't connect

**Ping of Death**
- Send oversized ping packet
- Crashes vulnerable systems

**State Exhaustion Attacks** (consume resources):

**Slowloris**
- Open many connections to web server
- Send partial HTTP requests slowly
- Keeps connections open, exhausts server capacity

**Application Layer Attacks** (target specific application):

**HTTP Flood**
- Legitimate-looking HTTP requests
- Overwhelms web server
- Hard to distinguish from real traffic

### DDoS Defenses

**Prevention**:
- Overprovision bandwidth (have extra capacity)
- Rate limiting
- SYN cookies (prevent SYN floods)
- Disable unused protocols
- Ingress/egress filtering

**Detection**:
- Baseline normal traffic patterns
- Monitor for anomalies (sudden traffic spikes)
- Flow analysis (NetFlow, sFlow)

**Mitigation**:
- DDoS mitigation services (Cloudflare, Akamai, AWS Shield)
- Scrubbing centers (filter attack traffic)
- Blackhole routing (drop all traffic to target temporarily)
- Content Delivery Networks (CDN) - distribute load

## Man-in-the-Middle (MitM) Attacks

**Description**: Attacker intercepts communication between two parties.

### ARP Spoofing (ARP Poisoning)

**How it works**:
1. Attacker sends fake ARP replies
2. Associates attacker's MAC with victim's IP
3. Traffic intended for victim goes to attacker
4. Attacker forwards traffic (invisible interception)

**Defense**:
- Static ARP entries
- Dynamic ARP Inspection (DAI)
- Encrypted communications (TLS)
- Network Access Control (NAC)

### DNS Spoofing (DNS Cache Poisoning)

**How it works**:
1. Attacker corrupts DNS cache
2. Redirects users to malicious site
3. Users think they're on legitimate site

**Defense**:
- DNSSEC (authenticates DNS responses)
- Use trusted DNS servers
- Monitor DNS traffic

### SSL Stripping

**How it works**:
1. User requests HTTPS site
2. Attacker downgrades to HTTP
3. User communicates over unencrypted HTTP
4. Attacker sees everything

**Defense**:
- HSTS (HTTP Strict Transport Security)
- Browser warnings for HTTP
- Educate users to check for HTTPS

## Spoofing Attacks

### IP Spoofing

**Description**: Forge source IP address in packets.

**Used in**:
- DDoS attacks (hide attacker's location)
- Amplification attacks
- Bypassing IP-based access controls

**Defense**:
- Ingress filtering (RFC 2827) - block packets with impossible source IPs
- Egress filtering - prevent your network from being used to spoof
- Use authentication (don't rely on IP address)

### MAC Spoofing

**Description**: Change MAC address to impersonate another device.

**Used in**:
- Bypass MAC filtering
- Hide identity on network
- Gain unauthorized access

**Defense**:
- 802.1X authentication (port-based)
- Network Access Control (NAC)
- Monitor for duplicate MACs
- Use encryption (WPA3)

## Sniffing and Eavesdropping

**Description**: Capture network traffic to steal sensitive data.

### Packet Sniffing

**Tools**:
- Wireshark (most popular)
- tcpdump
- Ettercap

**What can be captured**:
- Unencrypted passwords
- Session tokens
- Confidential data
- Network topology

**Requirements**:
- Access to network segment
- Network card in promiscuous mode
- Or: Man-in-the-middle position

**Defense**:
- Encryption (TLS, VPN, IPsec)
- Switched networks (vs. hubs)
- Physical security
- Detect promiscuous mode NICs

## Session Hijacking

**Description**: Steal or manipulate active sessions.

### TCP Session Hijacking

**Process**:
1. Attacker predicts TCP sequence numbers
2. Injects packets into session
3. Takes control of connection

**Defense**:
- Randomized sequence numbers
- Encryption (TLS)
- Mutual authentication

### Cookie Hijacking

**Process**:
1. Attacker steals session cookie (via sniffing or XSS)
2. Uses cookie to impersonate user

**Defense**:
- HTTPS only (secure flag on cookies)
- HttpOnly flag (prevents JavaScript access)
- SameSite cookie attribute
- Short session timeouts
- Bind session to IP address

## Wireless Attacks

### War Driving

**Description**: Drive around searching for Wi-Fi networks.

**Tools**: Kismet, WiFi Pineapple, smartphone apps

**Defense**: Not preventable, but secure your Wi-Fi properly.

### Rogue Access Points

**Description**: Unauthorized access point on network.

**Dangers**:
- Bypass network security
- Intercept traffic
- Foothold for attacks

**Defense**:
- Wireless IDS/IPS
- Regular site surveys
- 802.1X authentication
- MAC filtering (weak, but adds a layer)

### Evil Twin Attack

**Description**: Fake access point mimicking legitimate one.

**Process**:
1. Attacker creates AP with same SSID as legitimate
2. Uses stronger signal to attract connections
3. Intercepts all traffic

**Defense**:
- VPN (encrypt all traffic)
- Certificate-based authentication
- Educate users to verify networks

### WEP/WPA Cracking

**WEP (Wired Equivalent Privacy)** - BROKEN
- Weak 40-bit or 104-bit encryption
- Can be cracked in minutes

**WPA (Wi-Fi Protected Access)** - WEAK
- Vulnerable to offline dictionary attacks

**WPA2** - STANDARD (but has vulnerabilities)
- KRACK attack (Key Reinstallation Attack)

**WPA3** - CURRENT BEST
- Stronger encryption
- Forward secrecy
- Protection against offline attacks

**Defense**:
- Use WPA3 (or WPA2 if WPA3 unavailable)
- Strong, long passphrase
- Hide SSID (weak, but doesn't hurt)
- Disable WPS (vulnerable to brute force)

## Layer 2 Attacks

### CAM Table Overflow (MAC Flooding)

**How it works**:
1. Attacker floods switch with fake MAC addresses
2. CAM table fills up
3. Switch fails open (becomes hub)
4. Attacker can sniff all traffic

**Defense**:
- Port security (limit MACs per port)
- Dynamic port security

### VLAN Hopping

**Description**: Gain access to other VLANs.

**Techniques**:
- Double-tagging (add extra VLAN tag)
- Switch spoofing (pretend to be a switch)

**Defense**:
- Disable unused ports
- Don't use native VLAN
- Explicit tagging on all ports

## Routing Attacks

### BGP Hijacking

**Description**: Advertise fake BGP routes to redirect internet traffic.

**Impact**:
- Intercept traffic
- Blackhole traffic
- Censorship

**Defense**:
- RPKI (Resource Public Key Infrastructure)
- BGP monitoring
- Filter BGP announcements

### RIP Attacks

**Description**: Send fake routing updates.

**Defense**:
- RIP authentication
- Use more secure routing protocols (OSPF with auth)

## Key Takeaways

✅ **Reconnaissance** is the first phase - detect scans with IDS
✅ **DDoS attacks** overwhelm resources - use DDoS mitigation services
✅ **Man-in-the-Middle** attacks intercept traffic - encrypt everything
✅ **ARP spoofing** redirects Layer 2 traffic - use Dynamic ARP Inspection
✅ **DNS attacks** redirect users - implement DNSSEC
✅ **Wireless security** requires WPA3 and strong passphrases
✅ **Encryption (TLS, VPN, IPsec)** protects against most network attacks
✅ **Network segmentation** and **firewalls** limit attack impact`,
          order: 2,
          estimatedMinutes: 25,
          difficulty: 'advanced'
        },
        {
          title: 'Network Security Devices',
          description: 'Understand firewalls, IDS/IPS, VPNs, and other network security devices.',
          content: `# Network Security Devices

## Firewalls

**Purpose**: Control incoming and outgoing network traffic based on security rules.

### Types of Firewalls

**Packet Filtering Firewalls (Stateless)**

**How they work**:
- Inspect individual packets
- Check source/destination IP, port, protocol
- Make allow/deny decision

**Pros**:
- Fast and efficient
- Low overhead

**Cons**:
- No context (don't track connections)
- Can't detect fragmentation attacks
- Basic filtering only

**Example Rules**:
- Allow incoming port 443 (HTTPS)
- Block all traffic from IP 1.2.3.4
- Allow outgoing DNS (port 53)

**Stateful Inspection Firewalls**

**How they work**:
- Track connection state (connection table)
- Remember established connections
- Only allow return traffic for established connections

**Pros**:
- Context-aware (understands conversations)
- Better security than stateless
- Prevents unsolicited inbound traffic

**Cons**:
- Higher resource usage
- More complex

**Example**:
- User initiates HTTPS connection
- Firewall remembers this connection
- Return traffic automatically allowed
- Unsolicited inbound connections blocked

**Application Layer Firewalls (Proxy Firewalls)**

**How they work**:
- Operate at Layer 7 (Application)
- Understand application protocols (HTTP, FTP, etc.)
- Deep packet inspection
- Act as intermediary between client and server

**Pros**:
- Inspect application data
- Can filter based on content
- Hide internal IP addresses

**Cons**:
- Slower (more processing)
- Protocol-specific (need different proxies)

**Example**:
- Block HTTP requests with SQL injection patterns
- Filter URLs (content filtering)
- Block specific file types

**Next-Generation Firewalls (NGFW)**

**Features**:
- All features of stateful firewall
- Intrusion Prevention System (IPS)
- Application awareness and control
- Deep packet inspection
- SSL/TLS inspection
- Threat intelligence integration

**Vendors**: Palo Alto Networks, Fortinet, Cisco Firepower

**Web Application Firewalls (WAF)**

**Purpose**: Protect web applications from attacks.

**Protects against**:
- SQL injection
- Cross-site scripting (XSS)
- Cross-site request forgery (CSRF)
- File inclusion
- DDoS attacks

**Deployment**:
- In front of web servers
- Cloud-based (AWS WAF, Cloudflare)
- On-premises appliances

**Examples**: ModSecurity, AWS WAF, Cloudflare WAF

### Firewall Architectures

**Screened Subnet (DMZ)**

Internet <---> External Firewall <---> DMZ <---> Internal Firewall <---> Internal Network

**Benefits**:
- Public services isolated in DMZ
- Two layers of protection for internal network
- Compromise of DMZ doesn't directly expose internal network

**Dual-Homed Host**

- Firewall with two network interfaces
- One connected to internet, one to internal network
- All traffic goes through firewall

**Screened Host**

- Firewall protects single host (bastion host)
- Bastion host is hardened gateway

## Intrusion Detection and Prevention Systems

### IDS (Intrusion Detection System)

**Purpose**: Monitor network/host for malicious activity and alert.

**Detection Methods**:

**Signature-Based Detection**
- Matches patterns of known attacks
- Fast and accurate for known threats
- **Limitation**: Can't detect new (zero-day) attacks
- Like antivirus with signature database

**Anomaly-Based Detection (Behavioral)**
- Learns normal behavior baseline
- Flags deviations from normal
- Can detect unknown attacks
- **Limitation**: False positives

**Stateful Protocol Analysis**
- Understands protocols (HTTP, FTP, etc.)
- Detects protocol violations
- Fewer false positives than anomaly-based

**Types**:

**Network IDS (NIDS)**
- Monitors network traffic
- Placed at strategic points (perimeter, DMZ)
- Analyzes packets in real-time
- **Example**: Snort, Suricata, Zeek (Bro)

**Host IDS (HIDS)**
- Monitors single host
- Checks log files, file integrity, system calls
- Detects insider threats
- **Example**: OSSEC, Tripwire

### IPS (Intrusion Prevention System)

**Difference from IDS**: IPS can actively block/prevent attacks (inline device).

**Actions IPS can take**:
- Drop malicious packets
- Block attacker's IP address
- Reset TCP connections
- Reconfigure firewall rules
- Alert administrators

**Deployment**:
- Inline (all traffic passes through)
- Must be fast to avoid bottleneck
- Failure mode: fail-open (allow all) vs fail-closed (block all)

**Risk**: False positives can block legitimate traffic.

### IDS/IPS Evasion Techniques

**Fragmentation**
- Split attack across multiple packets
- IDS may not reassemble properly

**Obfuscation**
- Encode payloads (Unicode, hex encoding)
- Use unusual case (SeLeCt vs SELECT)

**Timing Attacks**
- Send packets very slowly
- IDS may timeout before detecting pattern

**Encryption**
- Encrypted traffic can't be inspected
- Need SSL/TLS decryption

**Defense**:
- Modern IDS/IPS handle these techniques
- SSL inspection
- Reassemble fragmented packets
- Normalize protocols

## Virtual Private Networks (VPNs)

**Purpose**: Create secure, encrypted connections over untrusted networks (like internet).

### Types of VPNs

**Site-to-Site VPN**
- Connects two networks (e.g., branch office to headquarters)
- Gateway-to-gateway
- Transparent to users

**Remote Access VPN**
- Connects individual user to network
- Client-to-gateway
- Used by remote employees

**SSL/TLS VPN**
- Uses web browser (no special client needed)
- Clientless access
- Good for contractors/guests
- **Example**: Cisco AnyConnect, Pulse Secure

**IPsec VPN**
- More complex configuration
- Requires VPN client software
- Stronger security
- Used for site-to-site and remote access

### VPN Protocols

**IPsec (Internet Protocol Security)**

**Modes**:
- **Transport Mode**: Encrypts payload only (used for host-to-host)
- **Tunnel Mode**: Encrypts entire IP packet (used for VPNs)

**Protocols**:
- **AH (Authentication Header)**: Authentication and integrity (no encryption)
- **ESP (Encapsulating Security Payload)**: Authentication, integrity, and encryption

**Key Exchange**: IKE (Internet Key Exchange)

**OpenVPN**
- Open-source VPN
- Uses SSL/TLS
- Flexible and secure
- Cross-platform

**WireGuard**
- Modern, lightweight VPN
- Faster than OpenVPN/IPsec
- Simpler codebase (easier to audit)

**L2TP/IPsec**
- L2TP (Layer 2 Tunneling Protocol) + IPsec encryption
- Common in Windows environments

**PPTP (Point-to-Point Tunneling Protocol)** - OBSOLETE
- ❌ **Insecure - don't use**
- Weak encryption
- Many known vulnerabilities

### VPN Security Considerations

**Split Tunneling**
- Some traffic goes through VPN, some directly to internet
- **Risk**: Bypasses corporate security controls
- **Recommendation**: Disable split tunneling for corporate VPN

**Always-On VPN**
- Automatically connects before user login
- Ensures all traffic encrypted
- Better security posture

**VPN Logging**
- No-log VPN providers (for privacy)
- Corporate VPNs should log (for security monitoring)

**Kill Switch**
- Blocks internet if VPN disconnects
- Prevents accidental data leakage

## Proxies

**Purpose**: Intermediary between client and server.

### Types of Proxies

**Forward Proxy**
- Sits between clients and internet
- Clients connect to proxy, proxy connects to internet
- **Use cases**:
  - Content filtering (block websites)
  - Caching (improve performance)
  - Anonymity (hide client IP)

**Reverse Proxy**
- Sits in front of web servers
- Clients connect to proxy, proxy forwards to servers
- **Use cases**:
  - Load balancing
  - SSL termination
  - Caching
  - DDoS protection
  - Hide backend servers

**Transparent Proxy**
- Client doesn't know proxy exists
- Intercepts traffic automatically

**Anonymous Proxy**
- Hides client IP from destination
- Destination sees proxy IP

**SOCKS Proxy**
- Works at Layer 5 (Session)
- Protocol-independent (works with any protocol)
- **SOCKS5**: Supports authentication

## Load Balancers

**Purpose**: Distribute traffic across multiple servers.

**Benefits**:
- High availability (if one server fails, others handle load)
- Scalability (add more servers to handle growth)
- Performance (distribute load evenly)

**Algorithms**:
- **Round Robin**: Distribute evenly in sequence
- **Least Connections**: Send to server with fewest active connections
- **IP Hash**: Same client always goes to same server (session persistence)
- **Weighted**: Some servers get more traffic (based on capacity)

**Health Checks**:
- Periodically check server availability
- Remove unhealthy servers from pool
- Automatic failover

**Layer 4 vs Layer 7**:
- **Layer 4 (Transport)**: Based on IP/port (faster, simpler)
- **Layer 7 (Application)**: Based on HTTP headers, URLs, cookies (more intelligent)

## Network Access Control (NAC)

**Purpose**: Control which devices can access network.

**Pre-Admission Control**:
- Check device before granting access
- Verify:
  - Antivirus up-to-date
  - OS patches installed
  - Device type (corporate vs. guest)
  - User credentials

**Post-Admission Control**:
- Monitor device behavior after connection
- Detect and respond to threats

**802.1X Authentication**:
- Port-based network access control
- **Components**:
  - **Supplicant**: Client device
  - **Authenticator**: Switch/access point
  - **Authentication Server**: RADIUS server

**Process**:
1. Device connects to network port
2. Port is blocked until authentication
3. Device provides credentials to RADIUS
4. If authenticated, port opens

**Use cases**: Enterprise networks, secure Wi-Fi

## Security Information and Event Management (SIEM)

**Purpose**: Collect, analyze, and correlate security logs from multiple sources.

**Data Sources**:
- Firewalls
- IDS/IPS
- Servers
- Endpoints
- Applications
- Network devices

**Functions**:
- Log aggregation
- Real-time analysis
- Correlation (connect related events)
- Alerting
- Reporting and dashboards
- Forensics

**Examples**: Splunk, IBM QRadar, ArcSight, ELK Stack

**Use Cases**:
- Detect coordinated attacks
- Compliance reporting
- Incident response
- Threat hunting

## Key Takeaways

✅ **Stateful firewalls** track connections; **stateless** inspect individual packets
✅ **NGFWs** combine firewall, IPS, and application control
✅ **IDS** monitors and alerts; **IPS** can block threats
✅ **VPNs** encrypt traffic over untrusted networks (use IPsec or OpenVPN)
✅ **Proxies** act as intermediaries (forward for clients, reverse for servers)
✅ **Load balancers** distribute traffic for availability and performance
✅ **NAC** controls device access with 802.1X authentication
✅ **SIEM** aggregates logs for correlation and analysis`,
          order: 3,
          estimatedMinutes: 23,
          difficulty: 'advanced'
        }
      ];

      for (const lessonData of domain4Lessons) {
        const existingLesson = await prisma.lesson.findFirst({
          where: {
            title: lessonData.title,
            domainId: commNetDomain.id
          }
        });
        if (!existingLesson) {
          await prisma.lesson.create({
            data: {
              ...lessonData,
              domainId: commNetDomain.id
            }
          });
          console.log(`✅ Lesson created: ${lessonData.title}`);
        }
      }
    }

    // ==========================================
    // DOMAIN 5: Identity and Access Management (IAM)
    // ==========================================
    const iamDomain = await prisma.domain.findFirst({
      where: { name: 'Identity and Access Management' }
    });

    if (iamDomain) {
      await prisma.domain.update({
        where: { id: iamDomain.id },
        data: { isActive: true }
      });

      const domain5Lessons = [
        {
          title: 'Identity and Access Management Fundamentals',
          description: 'Master the concepts of identification, authentication, authorization, and accountability.',
          content: `# Identity and Access Management Fundamentals

## The IAM Triad: AAA

### Authentication, Authorization, and Accounting

**Identification**: Claiming an identity ("I am Alice")

**Authentication**: Proving the identity ("Here's my password to prove I'm Alice")

**Authorization**: Determining what authenticated identity can do ("Alice can read file X but not delete it")

**Accountability (Accounting)**: Tracking what identity did ("Alice accessed file X at 2:00 PM")

## Identification

**Purpose**: Establish who the user claims to be.

**Methods**:
- Username
- Email address
- Employee ID
- Certificate distinguished name
- Biometric template

**Characteristics**:
- Must be unique
- Should be non-secret (usernames can be public)
- Used to start authentication process

**Best Practices**:
- Don't use personally identifiable information as usernames (like SSN)
- Use standardized naming convention (firstname.lastname)
- Case-insensitive usernames (avoid confusion)

## Authentication

**Purpose**: Verify the claimed identity.

### Authentication Factors

**Type 1: Something You Know** (Knowledge Factor)
- Passwords
- Passphrases
- PINs
- Security questions

**Pros**: Easy to implement, familiar to users
**Cons**: Can be forgotten, stolen, guessed, or phished

**Type 2: Something You Have** (Possession Factor)
- Smart cards
- Hardware tokens (RSA SecurID)
- Soft tokens (Google Authenticator, Authy)
- Mobile phone (SMS codes)
- USB security keys (YubiKey)

**Pros**: Harder to steal remotely
**Cons**: Can be lost, stolen, or duplicated; SMS is vulnerable to SIM swapping

**Type 3: Something You Are** (Inherence Factor)
- Fingerprint
- Facial recognition
- Iris scan
- Voice recognition
- Behavioral biometrics (typing pattern, gait)

**Pros**: Can't be lost or forgotten, unique to individual
**Cons**: Can't be changed if compromised, false acceptance/rejection rates, privacy concerns

**Type 4: Somewhere You Are** (Location Factor)
- GPS location
- IP address geolocation
- Network location (on corporate network vs. internet)

**Pros**: Additional context for authentication decisions
**Cons**: Can be spoofed (VPNs), not precise

**Type 5: Something You Do** (Behavioral Factor)
- Typing rhythm
- Mouse movement patterns
- Signature dynamics
- Gait analysis

**Pros**: Continuous authentication, hard to replicate
**Cons**: Can change over time (injury, stress), high false positive rate

### Multi-Factor Authentication (MFA)

**Definition**: Using two or more *different types* of factors.

**Examples**:
- ✅ Password (know) + SMS code (have) = MFA
- ✅ Password (know) + Fingerprint (are) = MFA
- ❌ Password + Security question = NOT MFA (both are "know")

**Why MFA Matters**:
- Microsoft study: MFA blocks 99.9% of account compromise attacks
- Even if password is stolen, attacker needs second factor

**Common MFA Methods**:

**SMS/Email Codes**
- Pros: Easy, no special hardware
- Cons: Vulnerable to interception, SIM swapping
- ⚠️ Better than nothing, but not most secure

**TOTP (Time-Based One-Time Password)**
- Apps: Google Authenticator, Microsoft Authenticator, Authy
- Generates 6-digit code that changes every 30 seconds
- Pros: Offline, no SMS vulnerabilities
- Cons: Can be phished, device must be secured

**Push Notifications**
- App on phone receives authentication request
- User approves/denies
- Pros: User-friendly, hard to phish (shows details of login attempt)
- Cons: User fatigue (may approve without checking)

**Hardware Security Keys**
- Physical USB/NFC devices (YubiKey, Titan Key)
- Phishing-resistant (uses challenge-response)
- Pros: Strongest MFA method, works offline
- Cons: Can be lost, costs money

**Biometric Authentication**
- Built into devices (Touch ID, Face ID)
- Pros: Convenient, hard to steal
- Cons: Can't be changed if compromised

### Password Security

**Password Policies (Traditional - being reconsidered)**:
- Minimum 8-14+ characters
- Mix of upper, lower, numbers, symbols
- Expiration (60-90 days)
- Password history (no reuse)

**NIST New Guidelines (SP 800-63B)**:
- **Longer is better**: Minimum 8, allow 64+ characters
- **No forced complexity**: Let users choose (but check against breach databases)
- **No mandatory expiration**: Only change if compromised
- **No security questions**: Answers are often guessable
- **Check against breached password lists**: HaveIBeenPwned, etc.
- **Allow password managers**: Don't block paste

**Password Attacks**:

**Brute Force**: Try every combination
- Defense: Rate limiting, account lockout, strong passwords

**Dictionary Attack**: Try common words/passwords
- Defense: Avoid dictionary words, password complexity

**Credential Stuffing**: Use leaked username/password pairs
- Defense: MFA, check against breach databases, unique passwords

**Password Spraying**: Try common passwords against many accounts
- Defense: Ban common passwords, monitor for patterns, MFA

**Phishing**: Trick user into revealing password
- Defense: User training, MFA, phishing-resistant authentication

**Keylogging**: Capture keystrokes
- Defense: Anti-malware, virtual keyboards, MFA

**Rainbow Tables**: Pre-computed hashes
- Defense: Salting passwords

**Password Storage**:
- ✅ **Hash** with strong algorithm (bcrypt, Argon2, scrypt)
- ✅ **Salt** (unique random value per password)
- ✅ **Iterate** (slow down hash computation)
- ❌ **Never** store passwords in plain text
- ❌ **Never** use weak hashing (MD5, SHA-1)

### Single Sign-On (SSO)

**Purpose**: Authenticate once, access multiple systems.

**Benefits**:
- User convenience (fewer passwords)
- Improved security (one strong authentication)
- Centralized access management
- Better user experience

**Protocols**:

**SAML (Security Assertion Markup Language)**
- XML-based
- Enterprise standard
- Used for web applications

**OAuth 2.0**
- Authorization framework (not authentication!)
- Token-based
- Used by APIs, mobile apps
- **Note**: OAuth is for authorization, not authentication

**OpenID Connect (OIDC)**
- Built on OAuth 2.0
- Adds authentication layer
- Used by Google Sign-In, Apple Sign-In
- Modern standard for web/mobile

**Kerberos**
- Ticket-based authentication
- Used in Active Directory
- Symmetric key cryptography

**Risks**:
- Single point of failure (SSO compromise = access to everything)
- Requires strong authentication (MFA essential)
- Session hijacking risk

### Federated Identity Management

**Purpose**: Share identity across organizations.

**Use Cases**:
- Partner organizations
- Cloud services
- Cross-domain authentication

**Example**: Use corporate credentials to log into AWS or Salesforce.

**Protocols**: SAML, OAuth 2.0 + OIDC

## Authorization

**Purpose**: Determine what authenticated user can do.

### Access Control Models

**Discretionary Access Control (DAC)**
- Owner controls access
- Owner can grant permissions to others
- Examples: File permissions in Windows/Linux

**Pros**: Flexible, user-controlled
**Cons**: Prone to over-sharing, difficult to audit

**Mandatory Access Control (MAC)**
- System enforces access based on labels
- Users cannot change access controls
- Examples: SELinux, military systems

**Pros**: Strong security, prevents leakage
**Cons**: Rigid, complex to manage

**Role-Based Access Control (RBAC)**
- Access based on roles (not individuals)
- Users assigned to roles
- Roles have permissions
- Examples: Admin, Editor, Viewer

**Pros**: Easier management, aligns with job functions
**Cons**: Role explosion (too many roles), role drift

**Attribute-Based Access Control (ABAC)**
- Access based on attributes (user, resource, environment)
- Dynamic evaluation
- Examples: "Managers in Finance can access budget files during business hours"

**Pros**: Fine-grained, flexible, context-aware
**Cons**: Complex policies, harder to troubleshoot

**Rule-Based Access Control**
- Access based on conditions/rules
- Examples: Time-based access, location-based access

### Permission Models

**Least Privilege**
- Users get minimum access needed
- Reduces risk of accidents and insider threats

**Separation of Duties**
- Critical tasks divided among multiple people
- Prevents fraud (requires collusion)

**Need-to-Know**
- Users only access data needed for their job
- Even if you have clearance, you don't access all data at that level

**Privilege Creep**
- Accumulation of permissions over time (job changes, projects)
- **Solution**: Regular access reviews, recertification

## Accountability (Accounting)

**Purpose**: Track and log user actions.

**Requirements**:
- **Who**: Which user
- **What**: What action
- **When**: Date and time
- **Where**: System, IP address, location
- **Result**: Success or failure

**Audit Logs Should**:
- Be tamper-proof (write-once, or signed)
- Be stored securely (encrypted, backed up)
- Have sufficient retention (regulatory requirements)
- Be reviewed regularly

**Use Cases**:
- Detect security incidents
- Compliance audits
- Forensic investigations
- User activity monitoring

## Access Control Lists (ACLs)

**Purpose**: Specify who can access what resources.

**Components**:
- **Subject**: User or process
- **Object**: Resource (file, network, etc.)
- **Access Rights**: Read, Write, Execute, Delete

**Example (File System)**:
- Alice: Read, Write
- Bob: Read
- IT Group: Full Control

**Advantages**:
- Granular control
- Easy to understand

**Disadvantages**:
- Management overhead (many files × many users)
- Hard to audit (permissions scattered)

## Identity Lifecycle Management

**Provisioning**: Create accounts when user joins
**Modification**: Update access when role changes
**De-provisioning**: Remove access when user leaves

**Best Practices**:
- Automate provisioning (integrate with HR systems)
- Immediate de-provisioning upon termination
- Regular access reviews (quarterly or annually)
- Disable before delete (preserve audit trail)

## Key Takeaways

✅ **Identification** claims identity; **Authentication** proves it; **Authorization** grants permissions; **Accountability** tracks actions
✅ **MFA** requires two different factor types (know, have, are)
✅ **Passwords** should be long (12+ characters) and checked against breaches
✅ **SSO** improves security and usability, but needs strong authentication
✅ **RBAC** assigns permissions based on roles
✅ **Least Privilege** minimizes access; **Separation of Duties** prevents fraud
✅ **Audit logs** must be tamper-proof and retained for compliance`,
          order: 1,
          estimatedMinutes: 22,
          difficulty: 'intermediate'
        }
      ];

      for (const lessonData of domain5Lessons) {
        const existingLesson = await prisma.lesson.findFirst({
          where: {
            title: lessonData.title,
            domainId: iamDomain.id
          }
        });
        if (!existingLesson) {
          await prisma.lesson.create({
            data: {
              ...lessonData,
              domainId: iamDomain.id
            }
          });
          console.log(`✅ Lesson created: ${lessonData.title}`);
        }
      }
    }

    // Note: Domains 6, 7, and 8 (Security Assessment and Testing, Security Operations, Software Development Security)
    // will have their detailed content added in the next iteration to keep file manageable.
    // For now, they are marked as active and ready for future content expansion.

    const remainingDomains = [
      'Security Assessment and Testing',
      'Security Operations',
      'Software Development Security'
    ];

    for (const domainName of remainingDomains) {
      const domain = await prisma.domain.findFirst({
        where: { name: domainName }
      });
      if (domain) {
        await prisma.domain.update({
          where: { id: domain.id },
          data: { isActive: true }
        });
        console.log(`✅ Domain activated: ${domainName} (content coming soon)`);
      }
    }

    // Seed achievements
    console.log('🏆 Seeding achievements...');
    const achievementsData = [
      // Learning Achievements
      {
        id: 'ach-first-lesson',
        name: 'First Steps',
        description: 'Complete your first lesson',
        category: 'learning' as const,
        icon: '🎯',
        requirement: JSON.stringify({ type: 'lessons_completed', value: 1 }),
        xpReward: 50,
        rarity: 'common' as const
      },
      {
        id: 'ach-five-lessons',
        name: 'Getting Started',
        description: 'Complete 5 lessons',
        category: 'learning' as const,
        icon: '📚',
        requirement: JSON.stringify({ type: 'lessons_completed', value: 5 }),
        xpReward: 100,
        rarity: 'common' as const
      },
      {
        id: 'ach-ten-lessons',
        name: 'Dedicated Learner',
        description: 'Complete 10 lessons',
        category: 'learning' as const,
        icon: '📖',
        requirement: JSON.stringify({ type: 'lessons_completed', value: 10 }),
        xpReward: 200,
        rarity: 'rare' as const
      },
      {
        id: 'ach-3-day-streak',
        name: 'Consistent',
        description: 'Maintain a 3-day learning streak',
        category: 'streak' as const,
        icon: '🔥',
        requirement: JSON.stringify({ type: 'streak_days', value: 3 }),
        xpReward: 75,
        rarity: 'common' as const
      },
      {
        id: 'ach-7-day-streak',
        name: 'Committed',
        description: 'Maintain a 7-day learning streak',
        category: 'streak' as const,
        icon: '🔥🔥',
        requirement: JSON.stringify({ type: 'streak_days', value: 7 }),
        xpReward: 150,
        rarity: 'rare' as const
      },
      {
        id: 'ach-1000-xp',
        name: 'Rising Star',
        description: 'Earn 1,000 total XP',
        category: 'mastery' as const,
        icon: '⭐',
        requirement: JSON.stringify({ type: 'xp_earned', value: 1000 }),
        xpReward: 100,
        rarity: 'common' as const
      },
      {
        id: 'ach-5000-xp',
        name: 'Expert in Training',
        description: 'Earn 5,000 total XP',
        category: 'mastery' as const,
        icon: '🌟',
        requirement: JSON.stringify({ type: 'xp_earned', value: 5000 }),
        xpReward: 500,
        rarity: 'rare' as const
      },
      {
        id: 'ach-domain-srm',
        name: 'Risk Management Pro',
        description: 'Complete all Security and Risk Management lessons',
        category: 'mastery' as const,
        icon: '🛡️',
        requirement: JSON.stringify({ type: 'domain_completed', value: 1, domainId: 'security-risk-management' }),
        xpReward: 500,
        rarity: 'epic' as const
      },
      {
        id: 'ach-domain-as',
        name: 'Asset Security Expert',
        description: 'Complete all Asset Security lessons',
        category: 'mastery' as const,
        icon: '🔒',
        requirement: JSON.stringify({ type: 'domain_completed', value: 1, domainId: 'asset-security' }),
        xpReward: 500,
        rarity: 'epic' as const
      }
    ];

    for (const achievementData of achievementsData) {
      await prisma.achievement.upsert({
        where: { id: achievementData.id },
        update: achievementData,
        create: achievementData
      });
    }
    console.log(`✅ ${achievementsData.length} achievements seeded`);

    // Seed Phase 2 Features - Challenges & Tournaments
    const now = new Date();
    const challengesData = [
      {
        name: 'Weekly XP Challenge',
        description: 'Earn 1000 XP this week to win bonus rewards!',
        type: 'weekly',
        startDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()),
        endDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 7),
        requirements: { type: 'xp_earned', target: 1000 },
        xpReward: 200,
        badgeReward: 'weekly_champion',
        isActive: true
      },
      {
        name: 'Daily Streak Master',
        description: 'Complete a 7-day study streak',
        type: 'daily',
        startDate: now,
        endDate: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
        requirements: { type: 'streak', target: 7 },
        xpReward: 500,
        badgeReward: 'streak_master',
        isActive: true
      },
      {
        name: 'CISSP Tournament',
        description: 'Compete for the top spot in this months CISSP challenge!',
        type: 'tournament',
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        endDate: new Date(now.getFullYear(), now.getMonth() + 1, 0),
        requirements: { type: 'questions_correct', target: 100 },
        xpReward: 1000,
        badgeReward: 'tournament_winner',
        isActive: true
      }
    ];

    for (const challengeData of challengesData) {
      const existing = await prisma.challenge.findFirst({
        where: { name: challengeData.name }
      });
      if (!existing) {
        await prisma.challenge.create({
          data: challengeData
        });
      }
    }
    console.log(`✅ ${challengesData.length} challenges seeded`);

    // Seed Leaderboards
    const leaderboardsData = [
      {
        name: 'All-Time Leaderboard',
        type: 'all_time',
        startDate: new Date('2024-01-01'),
        endDate: null,
        isActive: true
      },
      {
        name: 'Weekly Leaderboard',
        type: 'weekly',
        startDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()),
        endDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 7),
        isActive: true
      },
      {
        name: 'Monthly Leaderboard',
        type: 'monthly',
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        endDate: new Date(now.getFullYear(), now.getMonth() + 1, 0),
        isActive: true
      }
    ];

    for (const leaderboardData of leaderboardsData) {
      const existing = await prisma.leaderboard.findFirst({
        where: { name: leaderboardData.name }
      });
      if (!existing) {
        await prisma.leaderboard.create({
          data: leaderboardData
        });
      }
    }
    console.log(`✅ ${leaderboardsData.length} leaderboards seeded`);

    // Create user preferences for test user
    await prisma.userPreference.upsert({
      where: { userId: testUser.id },
      update: {},
      create: {
        userId: testUser.id,
        theme: 'light',
        studyReminders: true,
        emailNotifications: true,
        soundEffects: true,
        ttsEnabled: false,
        studyGoal: 30
      }
    });
    console.log('✅ User preferences created');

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
