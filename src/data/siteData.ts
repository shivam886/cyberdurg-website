// CyberDurg Complete Data Module
// Combines 100% of TCSA's compliance/audit offerings + CyberDurg's original digital defense services & contact info.

export const BRAND = {
  name: 'CyberDurg',
  tagline: 'Digital Defense',
  legalName: 'CyberDurg Digital Defense',
  domain: 'cyberdurg.in',
  phoneDisplay: '+91 70421 81424',
  phoneHref: '+917042181424',
  whatsappHref: 'https://wa.me/917042181424',
  email: 'sunil@cyberdurg.in',
  address: 'Street No: 19, Wazidpur, Sector 135, Noida, Uttar Pradesh, India',
  shortAddress: 'Sector 135, Noida, India',
  regions: 'India, USA, UK, Australia & UAE',
};

export interface FrameworkItem {
  slug: string;
  code: string;
  name: string;
  badge: string;
  category: 'Security' | 'Privacy' | 'AI' | 'Industry' | 'Regional';
  summary: string;
  description: string;
  timeline: string;
  deliverables: string[];
  whoNeedsIt: string;
  keyControls: string[];
}

export const FRAMEWORKS: FrameworkItem[] = [
  {
    slug: 'soc-2',
    code: 'SOC 2',
    name: 'SOC 2',
    badge: '300+ engagements supported',
    category: 'Security',
    summary:
      "We know where Type II evidence goes missing over the observation period, and we look there first. We handle the back-and-forth with the CPA firm while your engineers focus on controls.",
    description:
      'End-to-end SOC 2 Type I and Type II readiness, control design, evidence automation guidance, and independent CPA examination coordination across all five Trust Services Criteria.',
    timeline: '4–8 weeks (Type I) · 3–6 months (Type II)',
    deliverables: [
      'Scoping & gap assessment across chosen TSC',
      'Tailored security policies & risk register',
      'Continuous evidence collection playbook',
      'Grey-box VAPT aligned with audit expectations',
      'CPA firm selection & full audit session support',
    ],
    whoNeedsIt: 'B2B SaaS startups, cloud platforms, AI companies, and IT service providers selling into US and global enterprises.',
    keyControls: ['Security (CC1–CC9)', 'Availability', 'Processing Integrity', 'Confidentiality', 'Privacy'],
  },
  {
    slug: 'iso-27001',
    code: 'ISO 27001',
    name: 'ISO 27001',
    badge: 'All 93 Annex A controls',
    category: 'Security',
    summary:
      'Our leads know all 93 Annex A controls in working detail. We tell you where a certification body will look hardest and build an ISMS your team keeps running after audit day.',
    description:
      'Complete ISO/IEC 27001:2022 ISMS implementation covering Clauses 4–10, Statement of Applicability (SoA), risk treatment plan, internal audit, and Stage 1 / Stage 2 certification support.',
    timeline: '4–6 weeks to certification readiness',
    deliverables: [
      'Context of organization & ISMS scope',
      'Risk assessment & Statement of Applicability',
      '93 Annex A controls mapping & evidence kit',
      'Internal audit & management review facilitation',
      'Stage 1 & Stage 2 certification body coordination',
    ],
    whoNeedsIt: 'Growing tech firms, MSPs, fintechs, offshore development centers, and enterprises answering global RFPs.',
    keyControls: ['Organizational (37)', 'People (8)', 'Physical (14)', 'Technological (34)'],
  },
  {
    slug: 'dpdp',
    code: 'DPDP',
    name: 'DPDP Act',
    badge: 'Fully in force 13 May 2027',
    category: 'Privacy',
    summary:
      'We turn India’s Digital Personal Data Protection Act into everyday habits for your product, marketing and support teams, shaped around the way you collect data. A named vDPO can run it from there.',
    description:
      'Practical DPDP Act compliance covering data mapping, consent architecture, privacy notices, Data Principal rights workflows, processor agreements, and breach response readiness.',
    timeline: '3–6 weeks',
    deliverables: [
      'Personal data inventory & flow mapping',
      'Consent manager & notice redesign',
      'Data Principal rights & grievance SOPs',
      'Data processor contract addendum templates',
      'Board-ready breach notification playbook',
    ],
    whoNeedsIt: 'Every organization processing digital personal data of individuals in India — SaaS, fintech, e-commerce, health, and D2C.',
    keyControls: ['Lawful Purpose & Notice', 'Consent Management', 'Security Safeguards', 'Erasure & Retention', 'Breach Reporting'],
  },
  {
    slug: 'iso-42001',
    code: 'ISO 42001',
    name: 'ISO 42001',
    badge: 'With in-house AI red teaming',
    category: 'AI',
    summary:
      'We pair ISO 42001 lead-auditor expertise with in-house AI red teaming, so your governance gets tested as well as written. The same work gives you a head start on the EU AI Act.',
    description:
      'Artificial Intelligence Management System (AIMS) consulting built for teams shipping LLMs, agents, and ML models — blending ISO 42001 governance with adversarial testing.',
    timeline: '6–10 weeks',
    deliverables: [
      'AI system inventory & risk impact assessments',
      'AIMS policy framework & Annex A controls',
      'Human oversight & model lifecycle documentation',
      'Prompt-injection & AI red team assessment',
      'Certification readiness & auditor coordination',
    ],
    whoNeedsIt: 'AI-native startups, copilot builders, enterprise ML teams, and vendors facing AI procurement questionnaires.',
    keyControls: ['AI Governance', 'Impact Assessment', 'Data Quality', 'Transparency', 'Adversarial Testing'],
  },
  {
    slug: 'hipaa',
    code: 'HIPAA',
    name: 'HIPAA',
    badge: 'Health apps & business associates',
    category: 'Industry',
    summary:
      'We help health apps and business associates show US hospitals and insurers they can be trusted with patient data. Your Security Risk Assessment becomes a plan your engineers can follow.',
    description:
      'HIPAA Security Rule, Privacy Rule, and Breach Notification compliance including comprehensive Security Risk Analysis (SRA), ePHI inventory, BAA templates, and workforce training.',
    timeline: '4–8 weeks',
    deliverables: [
      'ePHI inventory & data flow diagrams',
      'OCR-aligned Security Risk Assessment (SRA)',
      'Administrative, physical & technical safeguards',
      'BAA review & vendor risk templates',
      'Role-based HIPAA workforce training',
    ],
    whoNeedsIt: 'Healthtech startups, clinical AI apps, telemedicine platforms, and healthcare BPO/software vendors handling ePHI.',
    keyControls: ['Security Risk Analysis', 'Access & Audit Controls', 'Encryption in Transit/Rest', 'BAA Governance', 'Incident Response'],
  },
  {
    slug: 'soc-1',
    code: 'SOC 1',
    name: 'SOC 1',
    badge: '100+ SOC 1 engagements',
    category: 'Security',
    summary:
      'Experience across 100+ SOC 1 engagements shows us which controls your clients’ auditors actually rely on. We keep scope tight and descriptions precise so nobody runs unnecessary controls.',
    description:
      'SSAE 18 / ISAE 3402 SOC 1 Type I and Type II readiness focused on Internal Control over Financial Reporting (ICFR), CUECs, and complementary subservice controls.',
    timeline: '4–8 weeks (Type I)',
    deliverables: [
      'ICFR control objective mapping',
      'CUEC & CSOC scoping documentation',
      'Walkthrough evidence pack & testing prep',
      'CPA firm audit management through sign-off',
    ],
    whoNeedsIt: 'Payroll processors, fintechs, billing platforms, ERPs, and BPO firms impacting client financial statements.',
    keyControls: ['Control Objectives', 'Change Management', 'Batch Processing', 'Logical Access', 'Reconciliations'],
  },
  {
    slug: 'iso-27701',
    code: 'ISO 27701',
    name: 'ISO 27701',
    badge: 'Lead-auditor certified',
    category: 'Privacy',
    summary:
      'We map each privacy control to DPDP and GDPR as we build it. Where the standard and the two laws overlap, one set of records covers all three.',
    description:
      'Privacy Information Management System (PIMS) extension to ISO 27001 for both PII Controllers and PII Processors, aligned directly with global privacy laws.',
    timeline: '4–6 weeks (with ISO 27001)',
    deliverables: [
      'Controller / Processor role determination',
      'PII lifecycle & retention registers',
      'DPIA methodology & executed assessments',
      'Cross-mapped GDPR & DPDP evidence library',
    ],
    whoNeedsIt: 'Enterprises and SaaS processors already pursuing ISO 27001 who need structured, auditable privacy assurance.',
    keyControls: ['PIMS Governance', 'PII Controller Controls', 'PII Processor Controls', 'Consent & DSAR'],
  },
  {
    slug: 'gdpr',
    code: 'GDPR',
    name: 'GDPR',
    badge: 'One programme with DPDP',
    category: 'Privacy',
    summary:
      'We know where GDPR and India’s DPDP agree and where they part ways. You get one privacy programme for both, with genuine differences handled separately.',
    description:
      'Practical EU & UK GDPR compliance implementation covering RoPA, lawful bases, SCCs, DPIAs, DSAR automation workflows, cookie governance, and breach response.',
    timeline: '4–6 weeks',
    deliverables: [
      'Article 30 Record of Processing Activities (RoPA)',
      'DPIA & Legitimate Interest Assessments',
      'DPAs, SCCs & cross-border transfer controls',
      '72-hour supervisory authority breach playbook',
    ],
    whoNeedsIt: 'Companies serving customers, employees, or partners in the European Union or United Kingdom.',
    keyControls: ['Lawful Basis', 'Data Subject Rights', 'Privacy by Design', 'Transfer Impact', 'Breach Notice'],
  },
  {
    slug: 'pci-dss',
    code: 'PCI DSS',
    name: 'PCI DSS',
    badge: 'Cardholder data security',
    category: 'Industry',
    summary:
      'Scope decides how hard PCI DSS will be. We start there, keep your cardholder data environment as small as it can honestly be, and run the penetration testing it calls for.',
    description:
      'PCI DSS v4.0 readiness, CDE segmentation strategy, SAQ / ROC preparation, ASV scanning coordination, and annual penetration testing.',
    timeline: '6–12 weeks',
    deliverables: [
      'CDE scoping & network segmentation blueprint',
      'PCI DSS v4.0 gap remediation roadmap',
      'Required internal & external penetration tests',
      'SAQ or QSA-ready ROC evidence binder',
    ],
    whoNeedsIt: 'Payment gateways, fintechs, merchants, and SaaS platforms storing, processing, or transmitting cardholder data.',
    keyControls: ['Network Segmentation', 'Cryptography', 'Access Control', 'Vulnerability Mgmt', 'Continuous Monitoring'],
  },
  {
    slug: 'iso-22301',
    code: 'ISO 22301',
    name: 'ISO 22301',
    badge: 'Operational resilience',
    category: 'Security',
    summary:
      'Built for teams whose recovery plan has to hold on the worst day. We bring deep resilience discipline to your business impact analysis, DR drills, and continuity plans.',
    description:
      'Business Continuity Management System (BCMS) implementation covering BIA, RTO/RPO modeling, crisis communications, tabletop exercises, and audit preparation.',
    timeline: '6–8 weeks',
    deliverables: [
      'Business Impact Analysis (BIA) & RTO/RPO matrix',
      'Business Continuity & Disaster Recovery plans',
      'Crisis simulation & tabletop exercise report',
      'Certification audit readiness & support',
    ],
    whoNeedsIt: 'Banks, critical infrastructure providers, cloud SaaS, logistics platforms, and regulated BPOs.',
    keyControls: ['BIA & Risk', 'Continuity Strategy', 'DR Testing', 'Crisis Comms', 'Continual Improvement'],
  },
  {
    slug: 'pdpl',
    code: 'PDPL',
    name: 'PDPL (KSA & UAE)',
    badge: 'Saudi Arabia & UAE',
    category: 'Regional',
    summary:
      'We work with both Saudi Arabia’s PDPL and the UAE’s PDPL. If you operate in both countries, one lead auditor handles both side by side.',
    description:
      'Gulf-region data privacy advisory aligned with Saudi SDAIA PDPL and UAE Federal Decree-Law No. 45, including residency, consent, and transfer controls.',
    timeline: '4–8 weeks',
    deliverables: [
      'Jurisdiction-by-jurisdiction gap analysis',
      'Cross-border transfer & localization mapping',
      'Arabic/English privacy notice guidance',
      'DPO setup & ongoing advisory support',
    ],
    whoNeedsIt: 'Organizations operating, selling, or hosting data in Saudi Arabia, the UAE, and the wider GCC.',
    keyControls: ['Data Localization', 'Explicit Consent', 'Transfer Safeguards', 'DPO Designation'],
  },
  {
    slug: 'eu-ai-act',
    code: 'EU AI',
    name: 'EU AI Act',
    badge: 'Mapped via ISO 42001',
    category: 'AI',
    summary:
      'We start by working out where each of your AI systems sits under the Act, before anyone writes a policy. The effort goes where the risk is, and the rest stays light.',
    description:
      'Risk tier classification, technical documentation, transparency obligations, and ISO 42001-crosswalked governance for AI providers and deployers entering the EU.',
    timeline: '4–8 weeks',
    deliverables: [
      'AI system inventory & risk tier classification',
      'Conformity & fundamental rights impact prep',
      'Technical documentation & logging specs',
      'ISO 42001 control reuse matrix',
    ],
    whoNeedsIt: 'AI vendors, enterprise model deployers, and SaaS teams with European users.',
    keyControls: ['Risk Classification', 'Data Governance', 'Human Oversight', 'Accuracy & Robustness'],
  },
  {
    slug: 'hitrust',
    code: 'HITRUST',
    name: 'HITRUST',
    badge: 'Builds on SOC 2 & ISO',
    category: 'Industry',
    summary:
      'If you already hold a SOC 2 report or an ISO 27001 certificate, we start there and only the gaps are new. We stay with you through external testing and validation.',
    description:
      'HITRUST CSF e1, i1, and r2 readiness assessments leveraging existing SOC 2, ISO 27001, and HIPAA evidence to minimize duplicate engineering effort.',
    timeline: '10–20 weeks',
    deliverables: [
      'e1 / i1 / r2 scoping & inheritance mapping',
      'Control maturity gap remediation plan',
      'Evidence validation & external assessor prep',
      'Continuous scoring & QA walkthroughs',
    ],
    whoNeedsIt: 'Healthcare SaaS and enterprises selling to major US payers and hospital networks.',
    keyControls: ['e1 Essentials', 'i1 Implemented', 'r2 Risk-based', 'Control Inheritance'],
  },
  {
    slug: 'iso-9001',
    code: 'ISO 9001',
    name: 'ISO 9001',
    badge: 'Tender & quality ready',
    category: 'Industry',
    summary:
      'We build ISO 9001 around how your team already delivers — lean enough that people still use it once the auditor has gone. Documents shared with ISO 27001 are written once.',
    description:
      'Quality Management System (QMS) implementation integrated cleanly with ISO 27001 ISMS to satisfy enterprise tenders and government RFPs.',
    timeline: '4–6 weeks',
    deliverables: [
      'Process mapping & quality objectives',
      'Integrated ISO 9001 + 27001 manual',
      'Internal audit & CAPA workflow',
      'Certification body audit support',
    ],
    whoNeedsIt: 'IT service providers, manufacturing tech firms, and B2B vendors responding to enterprise tenders.',
    keyControls: ['Process Approach', 'Risk-Based Thinking', 'Customer Focus', 'Continual Improvement'],
  },
  {
    slug: 'other-frameworks',
    code: '20+',
    name: 'SOC 3 · CMMC · FedRAMP · RBI · SAMA · NESA',
    badge: '20+ frameworks in all',
    category: 'Regional',
    summary:
      'The same lead auditors cover every one, so each new framework builds directly on the evidence and policies you have already put in place.',
    description:
      'Specialized readiness and advisory across CCPA/CPRA, SOC 3, CMMC 2.0, FedRAMP, RBI Cyber Security Framework, SEBI CSCRF, SAMA CSF, and UAE NESA.',
    timeline: 'Custom scope',
    deliverables: [
      'Cross-framework control mapping matrix',
      'Regulatory gap assessment & board briefing',
      'Technical control implementation support',
      'Audit coordination & remediation tracking',
    ],
    whoNeedsIt: 'Regulated fintechs, defense suppliers, US public-sector vendors, and GCC financial enterprises.',
    keyControls: ['RBI / SEBI CSCRF', 'CMMC 2.0', 'FedRAMP', 'SAMA & NESA', 'CCPA / CPRA'],
  },
];

export type ServiceCategory = 'Offensive' | 'Audit' | 'Assessment' | 'Advisory' | 'Defense';

export interface ServiceItem {
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  outputLabel: string;
  icon: string;
  longDesc: string;
  highlights: string[];
  deliverables: string[];
  idealFor: string;
}

export const SERVICE_CATEGORY_META: Record<ServiceCategory, { label: string; color: string }> = {
  Offensive: { label: 'Offensive testing', color: '#FB4A02' },
  Audit: { label: 'Audit', color: '#0B55DC' },
  Assessment: { label: 'Assessments', color: '#0d7a57' },
  Advisory: { label: 'A named officer', color: '#6b46c1' },
  Defense: { label: 'Core defense', color: '#0A3D99' },
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'vapt',
    title: 'VAPT',
    category: 'Offensive',
    shortDesc: 'Manual-first vulnerability assessment & penetration testing across networks, cloud, and apps.',
    outputLabel: 'Findings report and retest',
    icon: 'Crosshair',
    longDesc:
      'We go far beyond automated scanner dumps. Our offensive security engineers combine manual exploitation, business logic testing, and OWASP/PTES methodology to uncover real-world risk — followed by a free verification retest once you patch.',
    highlights: [
      'Manual-first exploitation beyond automated scanners',
      'Executive summary + developer-ready PoCs',
      'CVSS v3.1 risk rating & remediation guidance',
      'Complimentary retest & clean closure certificate',
    ],
    deliverables: ['Detailed Vulnerability Report', 'Executive Risk Summary', 'Remediation Playbook', 'Retest Attestation Letter'],
    idealFor: 'SOC 2, ISO 27001, PCI DSS, enterprise vendor questionnaires, and pre-launch security gates.',
  },
  {
    slug: 'application-pt',
    title: 'Application PT',
    category: 'Offensive',
    shortDesc: 'Web, API, and microservices penetration testing focused on OWASP Top 10 & logic flaws.',
    outputLabel: 'Findings report and retest',
    icon: 'Code2',
    longDesc:
      'Deep grey-box and black-box testing for modern React/Next.js apps, REST/GraphQL APIs, OAuth/JWT auth flows, multi-tenant isolation, and payment workflows.',
    highlights: [
      'OWASP Web & API Top 10 deep manual testing',
      'Auth bypass, IDOR & tenant isolation checks',
      'SAST & DAST integration advisory',
      'DevSecOps pipeline triage support',
    ],
    deliverables: ['API & Web Pentest Report', 'Reproducible Curl/Request PoCs', 'Fix Verification Retest'],
    idealFor: 'SaaS product teams, fintech APIs, and customer-facing web portals.',
  },
  {
    slug: 'ai-red-teaming',
    title: 'AI Red Teaming',
    category: 'Offensive',
    shortDesc: 'Adversarial testing for LLMs, RAG pipelines, copilots, and autonomous AI agents.',
    outputLabel: 'Findings report',
    icon: 'Cpu',
    longDesc:
      'Structured adversarial evaluation covering prompt injection, jailbreaking, sensitive data leakage, indirect RAG poisoning, excessive tool agency, and OWASP Top 10 for LLMs.',
    highlights: [
      'Direct & indirect prompt-injection testing',
      'RAG data leakage & tenant boundary checks',
      'Tool-use / agent privilege escalation tests',
      'Mapped cleanly to ISO 42001 & EU AI Act',
    ],
    deliverables: ['AI Threat Model & Risk Report', 'Attack Transcripts & Guardrail Fixes', 'ISO 42001 Evidence Artifact'],
    idealFor: 'AI startups, enterprise LLM copilots, and clinical/financial AI applications.',
  },
  {
    slug: 'secure-code-review',
    title: 'Secure Code Review',
    category: 'Offensive',
    shortDesc: 'Line-by-line source-level security review uncovering hard-to-catch architectural bugs.',
    outputLabel: 'Findings report',
    icon: 'FileCode2',
    longDesc:
      'Senior engineers review your critical authentication, cryptography, payment, and data-handling repositories manually alongside tailored static analysis rules.',
    highlights: [
      'Secrets, injection & auth flaw discovery',
      'Cryptographic implementation verification',
      'CI/CD dependency & supply-chain audit',
      'Actionable PR-ready remediation snippets',
    ],
    deliverables: ['Source Audit Findings Matrix', 'Architecture Hardening Notes', 'CI/CD Policy Recommendations'],
    idealFor: 'High-trust engineering teams before major releases or enterprise customer audits.',
  },
  {
    slug: 'cert-in-audit',
    title: 'CERT-In Audits',
    category: 'Audit',
    shortDesc: 'End-to-end compliance audits delivered with CERT-In empanelled audit partners.',
    outputLabel: 'Audit report and certificate',
    icon: 'BadgeCheck',
    longDesc:
      'Seamless coordination of mandatory CERT-In cybersecurity audits, safe-to-host assessments, and RBI/SEBI regulatory testing with clear project management from scoping to final certificate.',
    highlights: [
      'Delivered end to end with CERT-In empanelled partners',
      'Safe-to-host certificates for government/PSU tenders',
      'Full remediation walkthrough & re-audit support',
      'Single point of contact & predictable timeline',
    ],
    deliverables: ['CERT-In Audit Report', 'Safe-to-Host Certificate', 'Compliance Closure Summary'],
    idealFor: 'Fintechs, banks, cloud vendors, healthcare apps, and enterprises working with Indian government entities.',
  },
  {
    slug: 'cloud-security',
    title: 'Cloud Security',
    category: 'Assessment',
    shortDesc: 'AWS, Azure & GCP posture review, IAM hardening, encryption, and access management.',
    outputLabel: 'Assessment report',
    icon: 'Cloud',
    longDesc:
      'Comprehensive cloud security architecture assessment covering IAM least privilege, VPC segmentation, KMS encryption, container/Kubernetes hardening, logging, and CSPM baselines.',
    highlights: [
      'AWS, Azure & GCP CIS Benchmark review',
      'IAM privilege escalation & key rotation audit',
      'Storage bucket, KMS & network ACL checks',
      'Cloud Security Assessment & Terraform tips',
    ],
    deliverables: ['Cloud Posture Scorecard', 'Prioritized Remediation Backlog', 'Reference Hardening Guide'],
    idealFor: 'Cloud-native startups preparing for SOC 2, ISO 27001, or enterprise security reviews.',
  },
  {
    slug: 'cis-controls',
    title: 'CIS Controls IG1',
    category: 'Assessment',
    shortDesc: 'Essential cyber hygiene baseline assessment across assets, accounts, and defenses.',
    outputLabel: 'Assessment report',
    icon: 'ListChecks',
    longDesc:
      'Fast, practical maturity assessment against CIS Critical Security Controls Implementation Group 1 — giving growing businesses a clear, measurable security roadmap without enterprise bloat.',
    highlights: [
      'All 18 CIS Controls / IG1 safeguards reviewed',
      'Clear maturity score per domain',
      '90-day quick-win implementation sequence',
      'Direct crosswalk to ISO 27001 & SOC 2',
    ],
    deliverables: ['IG1 Maturity Scorecard', '90-Day Security Roadmap', 'Executive Board Deck'],
    idealFor: 'SMBs and fast-growing teams establishing their first formal security baseline.',
  },
  {
    slug: 'network-security',
    title: 'Network Security',
    category: 'Assessment',
    shortDesc: 'Firewall, segmentation, wireless, and perimeter defense protecting against unauthorized access.',
    outputLabel: 'Hardening blueprint',
    icon: 'Network',
    longDesc:
      'Protect your corporate and cloud networks against lateral movement, unauthorized access, DDoS exposure, and misconfigured edge services with structured architecture audits and testing.',
    highlights: [
      'Firewall rule & zero-trust segmentation review',
      'Internal/external network vulnerability scanning',
      'VPN, DNS & wireless access hardening',
      'IDS/IPS & SIEM monitoring recommendations',
    ],
    deliverables: ['Network Architecture Audit', 'Firewall Optimization Plan', 'Exposure Risk Report'],
    idealFor: 'Offices, data centers, hybrid enterprises, and regulated IT environments.',
  },
  {
    slug: 'vciso',
    title: 'vCISO',
    category: 'Advisory',
    shortDesc: 'Fractional CISO leadership guiding policies, audits, and enterprise deals without full-time overhead.',
    outputLabel: 'Named officer · retainer',
    icon: 'UserCheck',
    longDesc:
      'A senior cybersecurity leader embedded inside your team on a flexible retainer — owning your security roadmap, board reporting, enterprise security questionnaires, vendor reviews, and audit readiness.',
    highlights: [
      'Dedicated named senior security leader',
      'Enterprise customer RFP & questionnaire handling',
      'Quarterly risk register & board reporting',
      'Vendor risk management & incident readiness',
    ],
    deliverables: ['Annual Security Charter', 'Monthly Executive Risk Reviews', 'Customer Questionnaire Support'],
    idealFor: 'Series A–C startups, SaaS providers, and mid-market enterprises without a full-time CISO.',
  },
  {
    slug: 'vdpo',
    title: 'vDPO',
    category: 'Advisory',
    shortDesc: 'A named Data Protection Officer for your DPDP Act, GDPR, and PDPL obligations.',
    outputLabel: 'Named officer · retainer',
    icon: 'Scale',
    longDesc:
      'Ongoing privacy governance covering Data Principal requests, consent auditing, DPIAs, breach notifications, processor contracts, and regulatory readiness under DPDP and GDPR.',
    highlights: [
      'DPDP & GDPR ongoing privacy governance',
      'DSAR & grievance redressal workflow oversight',
      'DPIA reviews for new product features',
      'Regulatory breach response coordination',
    ],
    deliverables: ['Privacy Program Oversight', 'DPIA & Vendor Sign-offs', 'Annual Compliance Audit Report'],
    idealFor: 'Consumer apps, fintechs, healthtechs, and B2B data processors subject to DPDP or GDPR.',
  },
  {
    slug: 'mobile-security',
    title: 'Mobile Security',
    category: 'Defense',
    shortDesc: 'iOS & Android app testing, BYOD security, MDM governance, and mobile threat defense.',
    outputLabel: 'Mobile audit report',
    icon: 'Smartphone',
    longDesc:
      'From OWASP MASVS mobile application penetration testing to enterprise device security management and BYOD policy enforcement across distributed teams.',
    highlights: [
      'Android & iOS binary, storage & API testing',
      'SSL pinning, root/jailbreak & obfuscation checks',
      'BYOD & MDM security policy setup',
      'Mobile threat defense architecture',
    ],
    deliverables: ['MASVS Testing Report', 'BYOD Governance Policy', 'Remediation Verification'],
    idealFor: 'Mobile-first fintech, healthcare, delivery, and enterprise workforce apps.',
  },
  {
    slug: 'malware-protection',
    title: 'Malware Protection',
    category: 'Defense',
    shortDesc: 'Ransomware resilience, endpoint security (EDR), real-time scanning, and threat hunting.',
    outputLabel: 'Protection plan',
    icon: 'ShieldAlert',
    longDesc:
      'Harden endpoints against ransomware, info-stealers, and fileless malware with EDR rollout advisory, threat hunting playbooks, and rapid containment procedures.',
    highlights: [
      'EDR/XDR deployment & policy tuning',
      'Ransomware containment & immutable backup checks',
      'Real-time scanning & IOC threat hunting',
      'Incident response playbook validation',
    ],
    deliverables: ['Endpoint Hardening Baseline', 'Ransomware Playbook', 'Threat Hunting Checklist'],
    idealFor: 'Distributed teams, enterprises, and organizations handling sensitive IP or customer records.',
  },
  {
    slug: 'data-protection',
    title: 'Data Protection',
    category: 'Defense',
    shortDesc: 'Data classification, DLP implementation, privacy compliance, and end-to-end encryption.',
    outputLabel: 'DLP blueprint',
    icon: 'Database',
    longDesc:
      'Discover where sensitive data lives, classify crown-jewel assets, deploy practical Data Loss Prevention (DLP) rules, and enforce modern encryption across storage, transit, and endpoints.',
    highlights: [
      'Sensitive data discovery & classification schema',
      'DLP policy implementation across email & cloud',
      'At-rest & in-transit encryption verification',
      'Backup integrity & retention alignment',
    ],
    deliverables: ['Data Classification Matrix', 'DLP Policy Configuration Guide', 'Encryption Audit Notes'],
    idealFor: 'Financial services, healthcare, SaaS, and IP-heavy engineering companies.',
  },
  {
    slug: 'iot-security',
    title: 'IoT Security',
    category: 'Defense',
    shortDesc: 'Device authentication, network segmentation, firmware reviews, and IoT risk assessments.',
    outputLabel: 'Risk report',
    icon: 'Wifi',
    longDesc:
      'Secure connected devices, smart infrastructure, and edge gateways against weak credentials, exposed debug interfaces, unencrypted telemetry, and supply-chain vulnerabilities.',
    highlights: [
      'Device identity & mutual TLS authentication',
      'Firmware extraction & hardcoded-secret review',
      'Dedicated IoT VLAN & zero-trust segmentation',
      'OTA update signing & lifecycle security',
    ],
    deliverables: ['IoT Threat & Risk Assessment', 'Firmware Review Findings', 'Segmentation Architecture'],
    idealFor: 'Smart device OEMs, industrial IoT operators, logistics fleets, and connected healthcare.',
  },
  {
    slug: 'security-training',
    title: 'Security Training',
    category: 'Defense',
    shortDesc: 'Employee awareness programs, phishing simulations, secure coding & compliance training.',
    outputLabel: 'Training & certificates',
    icon: 'GraduationCap',
    longDesc:
      'Audit-ready security awareness and technical workshops tailored to your teams — combining live sessions, simulated phishing campaigns, compliance mandates, and completion evidence.',
    highlights: [
      'Role-based employee awareness sessions',
      'Controlled phishing simulations & metrics',
      'OWASP secure coding for engineering teams',
      'ISO 27001 / SOC 2 / HIPAA audit-ready records',
    ],
    deliverables: ['Live Workshops & Slides', 'Phishing Simulation Metrics', 'Completion Certificates'],
    idealFor: 'All organizations meeting annual awareness mandates or strengthening human defense.',
  },
];

export const TRACK_RECORD = [
  { value: 1000, suffix: '+', label: 'Audits & assessments coordinated' },
  { value: 300, suffix: '+', label: 'SOC 2 engagements supported' },
  { value: 10000, suffix: '+', label: 'Vulnerabilities identified & fixed' },
  { value: 500, suffix: '+', label: 'Professionals trained globally' },
];

export const APPROACH_PILLARS = [
  {
    label: 'People',
    title: 'Senior auditors, not account managers.',
    body: 'Every engagement is led directly by a named senior security specialist or lead auditor — holding hands-on experience across ISO 27001, ISO 27701, ISO 42001, SOC 2, DPDP, and manual penetration testing.',
  },
  {
    label: 'Process',
    title: 'A written process, a fixed fee.',
    body: 'Before any work starts you have the scope, milestones, and a fixed fee in writing. Evidence is collected once and mapped to every framework you run, so a second standard reuses most of the first.',
  },
  {
    label: 'Price',
    title: 'No hidden platform lock-in.',
    body: 'Zero forced recurring GRC software fees. For SOC 2, SOC 1, and ISO programs, certification body and CPA examination fees are laid out transparently before you sign so nothing arrives as a surprise.',
  },
];

export const METHODOLOGY = [
  {
    num: '01',
    phase: 'SCOPE',
    title: 'Gap Assessment',
    body: 'Every applicable control assessed against your real stack and data flows. Fixed fee and written timeline agreed before work starts.',
  },
  {
    num: '02',
    phase: 'BUILD',
    title: 'Policies & Evidence',
    body: 'We draft, your team approves. Tailored policies, risk registers, cloud hardening, and security testing — nothing left to generic templates.',
  },
  {
    num: '03',
    phase: 'AUDIT',
    title: 'To Decision',
    body: 'Independent accredited bodies or licensed CPA firms, with CyberDurg in every audit session answering questions beside your team.',
  },
  {
    num: '04',
    phase: 'MAINTAIN',
    title: 'Stay Certified',
    body: 'Surveillance audits, renewals, annual VAPT, phishing simulations, vCISO oversight, and continuous customer questionnaire readiness.',
  },
];

export const CLIENT_SECTORS = [
  'KAVACH FINTECH',
  'MERIDIAN AI',
  'NOVAHEALTH CLOUD',
  'VELOX LOGISTICS',
  'STRATA PAY',
  'QUANTUM EDGE',
  'AEROPULSE SYSTEMS',
  'VERIDIAN SAAS',
  'HELIOS MEDTECH',
  'IRONCLAD MSP',
  'CLOUDFORGE LABS',
  'ORBITAL COMMERCE',
];

export interface CaseStudy {
  slug: string;
  sector: string;
  headlineMetric: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  quote: string;
  author: string;
  role: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'gtm-ai-dual-cert',
    sector: 'GTM AI Platform',
    headlineMetric: '2 months to SOC 2 Type I + ISO 27001',
    title: 'Dual SOC 2 Type I & ISO 27001 in eight weeks',
    summary:
      'A fast-moving B2B AI platform needed both SOC 2 Type I and ISO 27001 to close two Fortune-500 enterprise deals before quarter end. CyberDurg built one unified control set across five domains with rapid auditor coordination.',
    challenge:
      'Engineering was shipping daily and could not spare two quarters to manage overlapping spreadsheets or duplicate evidence requests across two separate frameworks.',
    approach:
      'We mapped 82% control overlap up front, hardened AWS IAM and endpoint policies, drafted tailored ISMS policies in two weeks, and joined every auditor call.',
    outcome:
      'Achieved both SOC 2 Type I attestation and ISO 27001 certification within 8 weeks — unblocking enterprise procurement immediately.',
    deliverables: ['Cloud security', 'Endpoint security', 'People & training', 'Infrastructure hardening', 'Unified policies'],
    quote:
      'Delivering SOC 2 and ISO 27001 together in such a short timeframe saved our Q4 enterprise pipeline. CyberDurg acted like our in-house security team.',
    author: 'VP Engineering',
    role: 'B2B GTM AI Platform (Sample Engagement)',
  },
  {
    slug: 'healthtech-soc2-hipaa',
    sector: 'Clinical AI SaaS',
    headlineMetric: '20 weeks · SOC 2 Type II + HIPAA SRA',
    title: 'SOC 2 Type II & HIPAA risk analysis as one programme',
    summary:
      'A clinical documentation app processing sensitive patient records needed a SOC 2 Type II report alongside a formal HIPAA Security Risk Assessment for US hospital onboarding.',
    challenge:
      'Hospital security teams demanded both an independent Type II observation window and documented ePHI safeguards, BAAs, and workforce training.',
    approach:
      'Built the ePHI inventory and risk register in the first three weeks, authored 35 tailored policies, reviewed cloud BAAs, trained clinical staff, and guided the Type II examination across all five Trust Services Criteria.',
    outcome:
      'Clean Type II report plus complete HIPAA SRA delivered in one coordinated 20-week track with zero audit exceptions.',
    deliverables: ['HIPAA risk analysis', 'SOC 2 Type II', 'Policies & procedures', 'BAA & DPIA templates', 'Workforce training'],
    quote:
      'Running HIPAA and SOC 2 as a single evidence programme eliminated guesswork and gave our US hospital buyers instant confidence.',
    author: 'Head of Product Security',
    role: 'Clinical AI Platform (Sample Engagement)',
  },
  {
    slug: 'agentic-ai-pentest',
    sector: 'Agentic AI Revenue',
    headlineMetric: '4 months · SOC 2 Type II + VAPT',
    title: 'First SOC 2 Type II report paired with grey-box testing',
    summary:
      'An AI revenue platform reading live CRM signals needed its first SOC 2 Type II report and an independent penetration test covering both web APIs and AI prompt surfaces.',
    challenge:
      'Prospects asked tough questions about multi-tenant data isolation, prompt-injection resistance, and continuous operational monitoring.',
    approach:
      'Mapped controls across Security, Availability, Confidentiality, and Processing Integrity while executing a manual grey-box pentest and AI red team assessment.',
    outcome:
      'Earned a clean SOC 2 Type II report four months after the audit period began, with every critical and high finding remediated and retested.',
    deliverables: ['SOC 2 Type II', 'Processing integrity', 'Grey-box VAPT', 'AI red teaming', 'Audit support'],
    quote:
      'Their manual penetration test uncovered real auth edge cases automated scanners missed — and helped us pass our Type II examination smoothly.',
    author: 'CTO & Co-Founder',
    role: 'Agentic AI Platform (Sample Engagement)',
  },
  {
    slug: 'fintech-soc1-soc2',
    sector: 'Enterprise Fintech',
    headlineMetric: 'All 5 TSC · Zero first-time findings',
    title: 'Enterprise quote-to-cash SOC 1 & SOC 2 readiness',
    summary:
      'A financial operations vendor supporting global enterprises required aligned SOC 1 and SOC 2 Type II reports to keep enterprise renewals on schedule.',
    challenge:
      'Strict ICFR control objectives and all five Trust Services Criteria had to operate cleanly throughout the entire testing window.',
    approach:
      'Tailored client policies to auditor criteria, structured change-management evidence pipelines, and ran dry-run walkthroughs ahead of the CPA examination.',
    outcome:
      'Unblocked a seven-figure enterprise contract and established a repeatable quarterly compliance cadence.',
    deliverables: ['SOC 1 ICFR mapping', 'SOC 2 Type II', 'Change management', 'Evidence automation'],
    quote:
      'Our SOC 1 and SOC 2 journey could not have been more straightforward. Clear guidance from kickoff to signed report.',
    author: 'CISO',
    role: 'Enterprise Fintech Vendor (Sample Engagement)',
  },
  {
    slug: 'logistics-five-frameworks',
    sector: 'Air Cargo & Logistics',
    headlineMetric: '5 frameworks off 1 control set',
    title: 'Running five compliance frameworks off one unified control library',
    summary:
      'A mission-critical logistics software company served global airlines and freight forwarders requiring ISO 27001, SOC 2, GDPR, PCI DSS, and ISO 22301 simultaneously.',
    challenge:
      'Managing separate audits with disconnected consultants caused burnout, repeated evidence pulls, and inconsistent policies.',
    approach:
      'Consolidated all obligations into one master CyberDurg control library, acted as ongoing vCISO, and synchronized annual VAPT and DR testing.',
    outcome:
      'Cut audit prep effort by over 60% while keeping five active certifications continuously audit-ready.',
    deliverables: ['vCISO retainer', 'ISO 27001 & 22301', 'SOC 2 Type II', 'GDPR & PCI DSS', 'Annual VAPT'],
    quote:
      'Having one senior team steer all five frameworks turned compliance from a yearly scramble into calm operational rhythm.',
    author: 'VP Infrastructure',
    role: 'Global Logistics SaaS (Sample Engagement)',
  },
  {
    slug: 'dpdp-readiness-sprint',
    sector: 'Consumer SaaS India',
    headlineMetric: '6 weeks to DPDP Act readiness',
    title: 'Practical DPDP Act readiness & vDPO rollout',
    summary:
      'A high-volume Indian SaaS and consumer platform needed full DPDP Act readiness across consent notices, vendor DPAs, breach response, and retention rules ahead of enforcement.',
    challenge:
      'Legacy signup flows collected unbundled consent, and third-party analytics processors lacked structured data protection addendums.',
    approach:
      'Mapped every personal data touchpoint, redesigned consent UX and privacy notices, instituted DSAR workflows, and assigned a named CyberDurg vDPO.',
    outcome:
      'Full board-approved DPDP readiness in six weeks with ongoing quarterly audits and zero friction to product conversion.',
    deliverables: ['Data flow inventory', 'Consent UX overhaul', 'DPA templates', 'Named vDPO', 'Breach playbook'],
    quote:
      'CyberDurg translated dense legal language into concrete sprint tickets our product and engineering teams could actually ship.',
    author: 'Head of Legal & Compliance',
    role: 'Consumer SaaS Platform (Sample Engagement)',
  },
];

export const REVIEWS = [
  {
    text: 'They expertly mapped the overlapping controls between SOC 2 and ISO 27001, which saved our engineering team weeks of duplicate evidence work.',
    author: 'Engineering Lead',
    meta: 'SOC 2 + ISO 27001 · Mid-Market SaaS',
  },
  {
    text: 'Instead of handing over generic policy templates, CyberDurg took the time to understand our AWS architecture and real engineering workflows.',
    author: 'Risk & Security Manager',
    meta: 'Compliance Readiness · Fintech',
  },
  {
    text: 'Direct access to senior auditors, fast replies on WhatsApp, and zero handoffs to junior sales coordinators made the entire audit calm and predictable.',
    author: 'Founder & CEO',
    meta: 'SOC 2 Type I + ISO 27001 · AI Startup',
  },
  {
    text: 'Their manual-first VAPT found critical API authorization issues that automated scanners completely missed — with crisp PoCs our devs fixed in a day.',
    author: 'VP Engineering',
    meta: 'Web & API Pentest · Cloud Platform',
  },
  {
    text: 'They delivered the entire readiness sprint with speed, accuracy, and transparent fixed-fee pricing — zero surprise software invoices.',
    author: 'Operations Director',
    meta: 'ISO 27001 + VAPT · IT Services',
  },
  {
    text: 'CyberDurg turned DPDP Act obligations into clear, practical checklists across our product, marketing, and support teams.',
    author: 'Head of Product',
    meta: 'DPDP Readiness + vDPO · Consumer Tech',
  },
];

export interface ResourceItem {
  slug: string;
  type: 'Checklist' | 'Guide' | 'Template' | 'Explainer' | 'Podcast';
  title: string;
  summary: string;
  readTime: string;
  artVariant: '' | 'alt-1' | 'alt-2';
  href: string;
}

export const RESOURCES: ResourceItem[] = [
  {
    slug: 'iso-27001-checklist',
    type: 'Checklist',
    title: 'ISO 27001:2022 Readiness Checklist',
    summary: 'Step-by-step checklist covering Clauses 4–10, all 93 Annex A controls, SoA prep, and internal audit evidence.',
    readTime: '12 min read',
    artVariant: '',
    href: '/resources?tab=guides',
  },
  {
    slug: 'soc-2-guide',
    type: 'Guide',
    title: 'SOC 2 Complete Implementation Guide',
    summary: 'How to scope Type I vs Type II, choose Trust Services Criteria, avoid missing evidence, and pass CPA testing cleanly.',
    readTime: '15 min read',
    artVariant: 'alt-1',
    href: '/resources?tab=guides',
  },
  {
    slug: 'dpdp-template',
    type: 'Template',
    title: 'DPDP Compliance Checklist & Template',
    summary: 'Practical blueprint for personal data mapping, consent notices, processor addendums, and breach response under India’s DPDP Act.',
    readTime: '10 min read',
    artVariant: 'alt-2',
    href: '/resources?tab=guides',
  },
  {
    slug: 'soc-2-report-anatomy',
    type: 'Explainer',
    title: 'Anatomy of a SOC 2 Report — Explained',
    summary: 'Break down the auditor’s opinion, management assertion, system description, CUECs, and test results matrix.',
    readTime: '9 min read',
    artVariant: 'alt-1',
    href: '/resources?tab=guides',
  },
  {
    slug: 'iso-42001-guide',
    type: 'Guide',
    title: 'ISO 42001 Explained: AIMS, Controls & AI Testing',
    summary: 'How to build an AI Management System that satisfies enterprise buyers and aligns directly with the EU AI Act.',
    readTime: '14 min read',
    artVariant: '',
    href: '/resources?tab=guides',
  },
  {
    slug: 'soc-1-checklist',
    type: 'Checklist',
    title: 'SOC 1 Readiness Checklist (SSAE 18)',
    summary: 'Define ICFR control objectives, carve-out vs inclusive subservice orgs, and walkthrough evidence ahead of testing.',
    readTime: '11 min read',
    artVariant: 'alt-2',
    href: '/resources?tab=guides',
  },
];

// Preserved verbatim from cyberdurg.in/podcast.html!
export const PODCAST_EPISODES = [
  {
    id: 'ep-01',
    number: 'EP 01',
    title: 'Ethical Hacking Fundamentals',
    duration: '28 min',
    description:
      'A practical breakdown of reconnaissance, threat modeling, vulnerability discovery, responsible disclosure, and building a career in offensive cybersecurity.',
    topics: ['Reconnaissance', 'OWASP Top 10', 'Responsible Disclosure'],
  },
  {
    id: 'ep-02',
    number: 'EP 02',
    title: 'Social Engineering Attacks',
    duration: '34 min',
    description:
      'How modern phishing, pretexting, MFA fatigue, and executive impersonation bypass technical controls — and how phishing simulations train human defense.',
    topics: ['Phishing Tactics', 'MFA Fatigue', 'Security Culture'],
  },
  {
    id: 'ep-03',
    number: 'EP 03',
    title: 'Incident Response Planning',
    duration: '31 min',
    description:
      'Step-by-step preparation for ransomware and data breaches: containment playbooks, forensic readiness, DPDP/CERT-In reporting timelines, and tabletop drills.',
    topics: ['Containment', 'Forensics', 'Breach Reporting'],
  },
];

export const GLOSSARY = [
  { term: 'Annex A Controls', def: 'The catalog of 93 reference information security controls in ISO/IEC 27001:2022 grouped into Organizational, People, Physical, and Technological themes.' },
  { term: 'CERT-In', def: 'Indian Computer Emergency Response Team — the national nodal agency for cybersecurity incident reporting (6-hour window) and empanelled security audits.' },
  { term: 'CUEC', def: 'Complementary User Entity Controls — controls assumed by a service organization to be operated by its clients to meet SOC 1 / SOC 2 objectives.' },
  { term: 'DAST / SAST', def: 'Dynamic (running app) and Static (source code) Application Security Testing methods used together in modern DevSecOps pipelines.' },
  { term: 'DLP', def: 'Data Loss Prevention — policies and controls that detect and block unauthorized exfiltration of sensitive or regulated data.' },
  { term: 'DPDP Act', def: 'India’s Digital Personal Data Protection Act, 2023 governing lawful processing, consent, Data Principal rights, and breach safeguards.' },
  { term: 'ePHI', def: 'Electronic Protected Health Information regulated under the US HIPAA Security Rule.' },
  { term: 'ISMS / AIMS / PIMS', def: 'Management systems for Information Security (ISO 27001), Artificial Intelligence (ISO 42001), and Privacy Information (ISO 27701).' },
  { term: 'SoA', def: 'Statement of Applicability — a mandatory ISO 27001 document listing which Annex A controls apply, justification, and implementation status.' },
  { term: 'VAPT', def: 'Vulnerability Assessment and Penetration Testing — structured discovery plus manual exploitation to measure real security risk.' },
  { term: 'vCISO / vDPO', def: 'Virtual Chief Information Security Officer / Virtual Data Protection Officer providing executive governance on a flexible retainer.' },
  { term: 'Zero Trust', def: 'Security model that assumes no implicit trust based on network location and continuously verifies identity, device posture, and least-privilege access.' },
];

export const CONTACT_TOPICS = [
  'SOC 2',
  'ISO 27001',
  'SOC 1',
  'ISO 42001 (AI)',
  'ISO 27701',
  'HIPAA',
  'GDPR',
  'DPDP Act',
  'PDPL (KSA & UAE)',
  'PCI DSS',
  'ISO 22301 (BCMS)',
  'RBI / SEBI',
  'VAPT',
  'CERT-In Audit',
  'AI Red Teaming',
  'Cloud Security',
  'Network Security',
  'vCISO',
  'vDPO',
  'Security Training',
  'Other',
];

export const PRICING_TIERS = [
  {
    name: 'Startup',
    subtitle: 'Up to 35 employees · First certification',
    priceINR: '₹2.0L – ₹3.5L',
    priceUSD: '$2,800 – $4,800',
    priceGBP: '£2,200 – £3,800',
    badge: 'Most Popular',
    features: [
      'Fixed-fee ISO 27001 or SOC 2 Type I readiness',
      'Gap assessment & tailored policy kit',
      'Evidence library & audit walkthroughs',
      'Direct named senior auditor (no sales reps)',
      '₹0 annual GRC platform lock-in fee',
    ],
    cta: 'Get startup quote',
  },
  {
    name: 'Growth',
    subtitle: '36–150 employees · Multi-framework',
    priceINR: '₹3.8L – ₹7.5L',
    priceUSD: '$5,200 – $10,500',
    priceGBP: '£4,100 – £8,200',
    badge: 'Best Value',
    features: [
      'SOC 2 Type II + ISO 27001 unified control set',
      'Manual web/API VAPT + verification retest',
      'DPDP Act or GDPR privacy crosswalk',
      'Enterprise security questionnaire support',
      'Audit session representation through decision',
    ],
    cta: 'Get growth quote',
  },
  {
    name: 'Enterprise',
    subtitle: '150+ employees · Regulated & Global',
    priceINR: 'Custom Fixed Scope',
    priceUSD: 'Custom Fixed Scope',
    priceGBP: 'Custom Fixed Scope',
    badge: 'Full Defense',
    features: [
      'ISO 42001, HIPAA, PCI DSS, SOC 1, RBI/SEBI',
      'Dedicated vCISO & vDPO retainer',
      'AI red teaming, CERT-In & cloud architecture',
      'Continuous phishing drills & employee training',
      'Multi-entity & cross-border audit coordination',
    ],
    cta: 'Request custom scope',
  },
];
