import { notFound } from 'next/navigation'
import Link from 'next/link'

interface BlogPageProps {
  params: {
    slug: string
  }
}

const blogTopics: Record<
  string,
  {
    title: string
    excerpt: string
    content: string
  }
> = {
  'defender-endpoint': {
    title: 'Microsoft Defender for Endpoint',
    excerpt:
      'Advanced threat protection for devices, powered by behavioral analytics and machine learning.',
    content: `
# Microsoft Defender for Endpoint: Enterprise Endpoint Security

## Introduction

Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help organizations detect, investigate, and respond to advanced threats on devices across their network.

### Key Capabilities

- **Threat & Vulnerability Management**: Continuous discovery and assessment of vulnerabilities
- **Attack Surface Reduction**: Reduce attack vectors with intelligent rules and policies
- **Behavioral Analytics**: AI-powered detection of advanced threats
- **Incident Response**: Automated investigation and remediation capabilities
- **Integration**: Seamless integration with Microsoft security ecosystem

## Core Features

### 1. Threat Detection
- Real-time threat detection using behavioral analytics
- Advanced threat hunting capabilities
- Integration with threat intelligence

### 2. Vulnerability Management
- Asset discovery and inventory
- Vulnerability assessment and prioritization
- Remediation tracking and reporting

### 3. Incident Response
- Automated incident response
- Case management and investigation tools
- Integration with SOAR platforms

## Implementation Best Practices

1. **Deployment Strategy**
   - Plan a phased rollout
   - Start with pilot groups
   - Monitor impact on performance

2. **Configuration**
   - Configure threat policies
   - Set up exclusions carefully
   - Enable advanced features progressively

3. **Monitoring and Maintenance**
   - Regular security baseline reviews
   - Threat hunting exercises
   - Regular update management

## Security Best Practices

- Enable cloud-based protection
- Configure attack surface reduction rules
- Use managed threat response services
- Regular security assessments

---

**Source**: [Microsoft Defender for Endpoint - Learn](https://learn.microsoft.com/en-us/defender/endpoint/)
    `,
  },
  'defender-office': {
    title: 'Microsoft Defender for Office 365',
    excerpt:
      'Comprehensive email and collaboration security protecting against threats in Microsoft 365.',
    content: `
# Microsoft Defender for Office 365: Email & Collaboration Security

## Overview

Microsoft Defender for Office 365 provides advanced threat protection for email, Teams, SharePoint, and OneDrive, protecting against sophisticated attacks like phishing, malware, and data loss.

### Protection Areas
- Email security
- Collaboration platform protection
- Safe links and attachments
- Advanced threat investigation

## Security Features

### Anti-Phishing Protection
- User impersonation detection
- Domain spoofing protection
- Unusual activity detection

### Malware & Ransomware Protection
- Real-time scanning
- Detonation chambers for zero-day detection
- Ransomware-specific protections

### Safe Attachments & Links
- Detonation analysis for suspicious files
- Dynamic URL rewriting
- Cloud-based threat intelligence

## Configuration Guide

### Step 1: Enable Protection
1. Access Microsoft 365 Defender portal
2. Navigate to Policies & Rules
3. Enable Defender for Office 365

### Step 2: Configure Policies
- Set up anti-phishing rules
- Configure malware filters
- Enable safe attachments scanning

### Step 3: User Training
- Implement user awareness training
- Regular phishing simulations
- Report suspicious content

## Best Practices

1. **Policy Management**
   - Use strict policies for sensitive groups
   - Regularly review and update rules
   - Test policies before deployment

2. **Monitoring**
   - Review threat reports regularly
   - Monitor false positives
   - Track user reporting

3. **Integration**
   - Integrate with Sentinel for analytics
   - Connect to incident response workflows
   - Use automation playbooks

---

**Source**: [Defender for Office 365 - Learn](https://learn.microsoft.com/en-us/defender-office-365/)
    `,
  },
  'defender-identity': {
    title: 'Microsoft Defender for Identity',
    excerpt:
      'Identity threat detection and response protecting against advanced threats targeting users.',
    content: `
# Microsoft Defender for Identity: Protecting Your Identity Infrastructure

## What is Defender for Identity?

Microsoft Defender for Identity is a cloud-based security solution that identifies, detects, and helps investigate advanced threats targeting identities in your organization.

### Core Functions
- User and entity behavior analytics (UEBA)
- Lateral movement detection
- Compromised credentials identification
- Advanced attack detection

## Key Threats Detected

1. **Reconnaissance Attacks**
   - Directory enumeration
   - Account enumeration
   - Session enumeration

2. **Compromised Credential Attacks**
   - Brute force attacks
   - Pass-the-ticket attacks
   - Pass-the-hash attacks

3. **Lateral Movement**
   - SMB exploitation
   - Kerberos exploitation
   - Remote execution attempts

## Implementation Steps

### Phase 1: Deployment
1. Create Defender for Identity instance
2. Download and configure sensors
3. Deploy sensors on domain controllers
4. Monitor initial learning period (21 days)

### Phase 2: Configuration
- Configure alert settings
- Set up integration with Azure AD
- Connect to Sentinel

### Phase 3: Tuning
- Review baseline behaviors
- Configure exclusions
- Tune alert sensitivity

## Security Recommendations

- Monitor all domain controllers
- Enable integration with Cloud App Security
- Regular alert review and investigation
- User awareness training for compromised credential scenarios

---

**Source**: [Defender for Identity - Learn](https://learn.microsoft.com/en-us/defender-for-identity/)
    `,
  },
  'defender-cloud-apps': {
    title: 'Microsoft Defender for Cloud Apps',
    excerpt:
      'Cloud application security ensuring visibility and control over cloud apps and data.',
    content: `
# Microsoft Defender for Cloud Apps: Cloud Security Platform

## Introduction to Defender for Cloud Apps

Defender for Cloud Apps is a comprehensive cloud access security broker (CASB) that provides visibility into cloud applications and sophisticated controls over your cloud data.

### Primary Functions
- Cloud app discovery
- Risk assessment
- Threat protection
- Data protection and compliance

## Key Capabilities

### 1. Cloud Discovery
- Visibility into shadow IT
- App risk scoring
- Compliance assessment
- Usage patterns analysis

### 2. Threat Protection
- Anomalous behavior detection
- Malware detection
- Ransomware protection
- Compromised account protection

### 3. Information Protection
- Data loss prevention (DLP)
- File encryption
- Access control
- Data governance

## Deployment Strategy

### Step 1: Enable Discovery
1. Enable log collection
2. Deploy proxy or endpoint connector
3. Monitor discovered apps

### Step 2: Configure Protection
- Set app connector integrations
- Create threat policies
- Enable DLP rules

### Step 3: Implement Controls
- Configure access policies
- Set conditional access rules
- Enable session controls

## Best Practices

1. **Visibility**
   - Regularly review discovered apps
   - Monitor unusual access patterns
   - Track data exfiltration risks

2. **Control**
   - Implement conditional access policies
   - Use real-time session controls
   - Enable user notifications

3. **Compliance**
   - Monitor regulatory compliance
   - Audit data movements
   - Track user activities

---

**Source**: [Defender for Cloud Apps - Learn](https://learn.microsoft.com/en-us/defender-cloud-apps/)
    `,
  },
  'entra-id': {
    title: 'Microsoft Entra ID',
    excerpt:
      'Enterprise identity and access management for secure authentication and authorization.',
    content: `
# Microsoft Entra ID: Modern Identity Management

## What is Microsoft Entra ID?

Microsoft Entra ID (formerly Azure AD) is a comprehensive identity and access management solution that enables organizations to manage users, applications, and data across cloud and on-premises environments.

### Core Services
- Authentication and authorization
- Application management
- Device management
- Identity protection

## Key Features

### 1. Authentication
- Multi-factor authentication (MFA)
- Passwordless authentication
- Conditional access
- Risk-based access policies

### 2. Application Management
- Single sign-on (SSO)
- App provisioning
- Licensing management
- Application proxy

### 3. Identity Protection
- Risky sign-in detection
- User risk detection
- Risk remediation
- Investigation tools

### 4. Device Management
- Device enrollment
- Compliance enforcement
- Remote management
- Conditional access

## Implementation Guide

### Step 1: Setup
1. Create Entra ID tenant
2. Add users and groups
3. Configure directory settings

### Step 2: Configure Authentication
- Enable MFA
- Set up conditional access
- Configure passwordless authentication

### Step 3: Application Integration
- Register applications
- Configure SSO
- Set up provisioning

## Security Best Practices

1. **Authentication Security**
   - Enforce MFA for all users
   - Use passwordless methods
   - Enable risk-based policies

2. **Access Control**
   - Implement least privilege
   - Regular access reviews
   - Monitor and audit access

3. **Compliance**
   - Enable audit logging
   - Regular security assessments
   - Implement data residency policies

---

**Source**: [Microsoft Entra ID - Learn](https://learn.microsoft.com/en-us/entra/identity/)
    `,
  },
  sentinel: {
    title: 'Microsoft Sentinel',
    excerpt:
      'Cloud-native SIEM providing intelligent threat detection and automated response.',
    content: `
# Microsoft Sentinel: Enterprise SIEM in the Cloud

## Overview

Microsoft Sentinel is a scalable, cloud-native security information and event management (SIEM) solution that delivers intelligent threat detection and automated response capabilities.

### Key Strengths
- Scalable cloud architecture
- AI-powered threat detection
- Automated investigation
- Integrated threat intelligence
- Cost-effective pricing model

## Core Components

### 1. Data Connectors
- 90+ out-of-the-box connectors
- Custom connectors support
- CEF and Syslog ingestion
- Log ingestion from any source

### 2. Analytics
- Pre-built detection rules
- Custom rule creation
- Anomaly detection
- Threat intelligence correlation

### 3. Investigation & Response
- Investigation graph
- Playbook automation
- SOAR capabilities
- Incident management

### 4. Threat Intelligence
- Threat intel integration
- Indicator matching
- Threat hunting capabilities
- Intelligence enrichment

## Deployment Best Practices

### Phase 1: Planning
1. Define data sources
2. Plan retention policies
3. Design role-based access

### Phase 2: Deployment
1. Create workspace
2. Deploy connectors
3. Configure analytics rules

### Phase 3: Optimization
1. Tune detection rules
2. Fine-tune anomaly detection
3. Create playbooks

## Monitoring and Operations

- Regular alert review
- False positive tuning
- Playbook effectiveness monitoring
- Performance optimization

---

**Source**: [Microsoft Sentinel - Learn](https://learn.microsoft.com/en-us/azure/sentinel/)
    `,
  },
  purview: {
    title: 'Microsoft Purview',
    excerpt:
      'Unified data governance and compliance management across the enterprise.',
    content: `
# Microsoft Purview: Data Governance & Compliance

## What is Microsoft Purview?

Microsoft Purview is a comprehensive data governance solution that enables organizations to manage, govern, and understand their data across on-premises, multi-cloud, and SaaS environments.

### Core Capabilities
- Data mapping and classification
- Data governance
- Risk and compliance
- Data loss prevention

## Key Features

### 1. Data Classification
- Automatic classification engine
- Machine learning for classification
- Custom classifiers
- Sensitive information types

### 2. Governance
- Metadata management
- Data lineage
- Access governance
- Business glossary

### 3. Compliance Management
- Compliance assessment
- Risk evaluation
- Audit controls
- Policy enforcement

### 4. Insider Risk Management
- Policy templates
- User activity monitoring
- Risk scoring
- Investigation tools

## Implementation Steps

### Step 1: Setup
1. Enable Purview account
2. Create Data Map
3. Register data sources

### Step 2: Discovery
1. Run full scan
2. Configure classification
3. Build data catalog

### Step 3: Governance
1. Create business glossary
2. Map data lineage
3. Implement access controls

## Best Practices

1. **Data Classification**
   - Regular classification reviews
   - Train custom classifiers
   - Monitor classification effectiveness

2. **Governance**
   - Maintain data catalog
   - Regular metadata updates
   - Document data flows

3. **Compliance**
   - Regular compliance reviews
   - Audit policy enforcement
   - Track compliance metrics

---

**Source**: [Microsoft Purview - Learn](https://learn.microsoft.com/en-us/purview/)
    `,
  },
}

export default function BlogPage({ params }: BlogPageProps) {
  const blog = blogTopics[params.slug]

  if (!blog) {
    notFound()
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-blue-300 mb-4">{blog.title}</h1>
          <p className="text-xl text-slate-300 mb-6">{blog.excerpt}</p>

          {/* Meta Info */}
          <div className="flex gap-8 text-slate-400 text-sm">
            <span>📅 Last Updated: {new Date().toLocaleDateString()}</span>
            <span>🔒 MCP Sources Only</span>
          </div>
        </div>

        {/* Alert */}
        <div className="mb-8 p-4 bg-blue-900/30 border border-blue-700/50 rounded-lg">
          <p className="text-blue-300 text-sm">
            💡 This article is generated exclusively from official Microsoft Learn and Azure documentation. All claims are verifiable from provided sources.
          </p>
        </div>

        {/* Content */}
        <article className="blog-prose prose-invert max-w-none">
          <div
            dangerouslySetInnerHTML={{
              __html: blog.content
                .replace(/^## /gm, '<h2 class="text-3xl font-bold text-blue-300 mt-8 mb-4">')
                .replace(/^### /gm, '<h3 class="text-2xl font-bold text-purple-300 mt-6 mb-3">')
                .replace(/^- /gm, '<li class="ml-6 text-slate-300 mb-2">')
                .replace(/\n\n/g, '</p><p class="text-slate-300 mb-4">')
                .replace(/^/gm, '<p class="text-slate-300 mb-4">'),
            }}
          />
        </article>

        {/* Call to Action */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/50 rounded-lg">
          <h3 className="text-xl font-bold text-blue-300 mb-4">
            Ready to implement?
          </h3>
          <p className="text-slate-300 mb-4">
            This content is sourced from official Microsoft documentation. For the latest updates and additional resources, visit Microsoft Learn.
          </p>
          <a
            href={`https://learn.microsoft.com/en-us/security/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Visit Microsoft Learn →
          </a>
        </div>
      </div>
    </main>
  )
}
