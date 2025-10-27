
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
   - Age 34 → Age range 30-39
   - Specific city → State/region
   - Exact salary → Salary band

3. **Suppression**
   - Remove rare values
   - Omit outliers
   - Delete small populations

**Limitation**: Re-identification risk through data linkage

### Pseudonymization
**Definition**: Replace identifiers with pseudonyms while maintaining ability to re-identify

**How it works**:
- Real identifier → Pseudonymous ID
- Mapping table kept separately
- Original data protected
- Analysis done on pseudonymous data

**Example**: Patient 123456789 → Research Subject #X7Y2Z9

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

**Example**: Credit card 4532-1234-5678-9012 → ****-****-****-9012

### Tokenization
**Definition**: Replace sensitive data with non-sensitive token

**How it works**:
1. Original data sent to tokenization system
2. Random token generated
3. Token returned and used in systems
4. Mapping stored in secure token vault
5. Detokenize only when necessary

**Example**: CC# 4532123456789012 → Token: TK-X7Y2Z9M4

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
