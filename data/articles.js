window.PORTFOLIO_ARTICLES = [
  {
    id: 'multi-tenant-isolation-prisma',
    title: 'Enforcing Multi-Tenant Isolation & SSRF Validation in CommerceX',
    category: 'SaaS Engineering',
    date: '2026',
    readTime: '6 min read',
    level: 'Intermediate',
    summary: 'How CommerceX separates PostgreSQL transactional data, MongoDB CMS documents, and Redis state while preventing cross-tenant IDOR, XSS, and cloud-metadata SSRF.',
    tags: ['SaaS', 'PostgreSQL', 'Prisma', 'Tenant Isolation', 'AppSec'],
    references: [
      'CommerceX Repository: https://github.com/gunjansinghpawar/Multi-Tenant-Ecommerce-SaaS',
      'OWASP Broken Object Level Authorization & SSRF Prevention'
    ],
    sections: [
      {
        heading: 'Why Multi-Tenant Bugs Happen',
        body: 'In multi-tenant SaaS backends, forgetting a single `tenantId` filter inside an update or lookup handler creates a Broken Object Level Authorization (IDOR) vulnerability. Relying purely on developer discipline across dozens of service files does not scale.'
      },
      {
        heading: 'ORM Isolation + Input Hardening',
        body: 'In CommerceX (`packages/database` & `packages/security`), `createTenantScopedClient` intercepts Prisma model operations via `$extends`, while `zodSanitizedHtml` and `zodSecureUrl` sanitize rich text and reject private/cloud-metadata URLs such as `169.254.169.254`.'
      },
      {
        heading: 'Testing Isolation with Vitest',
        body: 'Testing `findFirst` and `update` interception inside `tests/security/tenant-isolation.test.ts` makes tenant scoping repeatable in `npm run test:security`.'
      }
    ]
  },
  {
    id: 'backend-devs-to-soc-analysts',
    title: 'Why Full-Stack & Backend Engineering Prepares You for SOC Analysis',
    category: 'SOC Analysis',
    date: '2026',
    readTime: '5 min read',
    level: 'Beginner–Intermediate',
    summary: 'Understanding HTTP lifecycles, JWT claims, database queries, and Winston/Express logs makes investigating suspicious authentication and API telemetry far more intuitive.',
    tags: ['SOC', 'Backend', 'Authentication', 'Logs'],
    references: ['MITRE ATT&CK Framework: https://attack.mitre.org/', 'OWASP Logging Cheat Sheet'],
    sections: [
      {
        heading: 'Seeing Past the Alert Summary',
        body: 'When a SIEM raises an alert for anomalous API traffic or repeated 401 responses, a developer who has built Express middleware, JWT refresh flows, and rate limiters immediately knows what normal vs abnormal traffic looks like.'
      },
      {
        heading: 'Structured Logging Matters',
        body: 'Building backends with Winston or structured loggers teaches why every authentication event needs a correlation ID, source IP context, outcome status, and UTC timestamp.'
      }
    ]
  },
  {
    id: 'jwt-rbac-hardening',
    title: 'JWT Authentication, Signed Storage & RBAC Hardening Lessons',
    category: 'Cybersecurity',
    date: '2026',
    readTime: '6 min read',
    level: 'Intermediate',
    summary: 'Practical security engineering lessons from auditing RBAC, private signed storage URLs, magic-byte upload checks, and CORS allowlists across real projects.',
    tags: ['AppSec', 'JWT', 'RBAC', 'Signed URLs'],
    references: ['OWASP Authentication Cheat Sheet', 'MDN Set-Cookie Security Attributes'],
    sections: [
      {
        heading: 'Auth Before Parsing & Magic Bytes',
        body: 'In recruitment platforms handling resumes and photos, enforcing `requireAdmin` before UUID parameter validation and checking file magic bytes rather than trusting MIME headers stops spoofed executables early.'
      },
      {
        heading: 'Defense in Depth on APIs',
        body: 'Combining `helmet` security headers, `express-rate-limit`, explicit CORS origin allowlists (`brainstax/backend/server.ts`), and strict DTO validation prevents brute force and mass-assignment.'
      }
    ]
  },
  {
    id: 'owasp-study-notes',
    title: 'OWASP Top 10 Defensive Study Notes for Full-Stack Engineers',
    category: 'Cybersecurity',
    date: '2026',
    readTime: '5 min read',
    level: 'Beginner',
    summary: 'Mapping Broken Access Control (A01), Cryptographic Failures (A02), Injection (A03), and SSRF (A10) directly to TypeScript/Node.js mitigations.',
    tags: ['OWASP', 'Secure Coding', 'AppSec'],
    references: ['OWASP Top 10: https://owasp.org/www-project-top-ten/'],
    sections: [
      {
        heading: 'A01 Broken Access Control & A10 SSRF',
        body: 'Server-side RBAC guards, Prisma tenant scoping, and strict URL hostname/IP validation eliminate entire classes of horizontal privilege escalation and metadata SSRF.'
      }
    ]
  },
  {
    id: 'mitre-attack-study',
    title: 'MITRE ATT&CK Mapping for Junior SOC Analysts',
    category: 'SOC Analysis',
    date: '2026',
    readTime: '5 min read',
    level: 'Beginner',
    summary: 'Using Tactics and Techniques (`T1110`, `T1190`, `T1059.001`, `T1071.004`) to connect raw authentication, API, and Sysmon alerts to adversary behavior.',
    tags: ['MITRE ATT&CK', 'SOC', 'Detection'],
    references: ['MITRE ATT&CK Enterprise Matrix: https://attack.mitre.org/'],
    sections: [
      {
        heading: 'Why Standardizing Matters',
        body: 'Mapping an alert to `T1110.003 Password Spraying` or `T1059.001 PowerShell` gives escalation teams immediate behavioral context and points straight to relevant data sources and mitigations.'
      }
    ]
  },
  {
    id: 'react-performance-optimization',
    title: 'React & Next.js Performance Optimization Patterns',
    category: 'Software Engineering',
    date: '2025',
    readTime: '4 min read',
    level: 'Intermediate',
    summary: 'Practical ways to reduce unnecessary re-renders, split client bundles, and balance Server Components with lightweight client state.',
    tags: ['React', 'Next.js', 'Performance'],
    references: ['React Documentation: Rendering & Memoization'],
    sections: [
      {
        heading: 'State Placement & Granular Selectors',
        body: 'Using Zustand selectors or scoped Redux slices keeps large dashboard trees from re-rendering when a single filter or drawer state changes.'
      }
    ]
  },
  {
    id: 'mongodb-postgresql-polyglot',
    title: 'Choosing Between MongoDB and PostgreSQL in Production Systems',
    category: 'Backend Architecture',
    date: '2025',
    readTime: '5 min read',
    level: 'Intermediate',
    summary: 'Lessons from using MongoDB/Mongoose in Brainstax and Medico AI versus PostgreSQL/Prisma in CommerceX and Eventlo.',
    tags: ['MongoDB', 'PostgreSQL', 'Prisma', 'Schema Design'],
    references: ['CommerceX Architecture README'],
    sections: [
      {
        heading: 'Relational Integrity vs Document Flexibility',
        body: 'Orders, payments, organizations, and memberships thrive in PostgreSQL + Prisma, whereas CMS page blocks and conversational logs fit MongoDB naturally.'
      }
    ]
  },
  {
    id: 'log-preservation-forensics-basics',
    title: 'Digital Forensics & Timeline Reconstruction Fundamentals',
    category: 'Digital Forensics',
    date: '2026',
    readTime: '4 min read',
    level: 'Beginner',
    summary: 'Study notes on evidence preservation, SHA-256 integrity hashing, order of volatility, and UTC timeline normalization.',
    tags: ['Forensics', 'Timelines', 'Evidence'],
    references: ['NIST SP 800-86 Guide to Integrating Forensic Techniques into Incident Response'],
    sections: [
      {
        heading: 'Order of Volatility & UTC Normalization',
        body: 'Preserve volatile memory and active connections before disk artifacts, hash every acquired artifact with SHA-256, and convert all timestamps to UTC before correlating.'
      }
    ]
  },
  {
    id: 'android-apk-static-notes',
    title: 'Android APK Static Review Notes (JADX & APKTool Study)',
    category: 'Digital Forensics',
    date: '2026',
    readTime: '5 min read',
    level: 'Intermediate',
    summary: 'Introductory notes on inspecting `AndroidManifest.xml`, excessive permissions, exported components, and cleartext traffic flags statically.',
    tags: ['Malware Analysis', 'Android', 'JADX', 'APKTool'],
    references: ['OWASP MASVS / MASTG'],
    sections: [
      {
        heading: 'Manifest & Permission Triage',
        body: 'Reviewing `uses-permission`, `android:exported="true"`, and `networkSecurityConfig` reveals unnecessary exposure before any dynamic sandbox testing.'
      }
    ]
  },
  {
    id: 'osint-passive-enrichment-basics',
    title: 'Responsible OSINT & Threat Intelligence Basics for Junior Analysts',
    category: 'Threat Intelligence',
    date: '2026',
    readTime: '5 min read',
    level: 'Beginner',
    summary: 'How passive DNS, RDAP, certificate transparency, and reputation feeds help enrich suspicious alerts safely without alerting adversaries.',
    tags: ['OSINT', 'Threat Intel', 'IOCs'],
    references: ['FIRST Traffic Light Protocol (TLP)', 'crt.sh Certificate Search'],
    sections: [
      {
        heading: 'Passive Collection & Defanging',
        body: 'Always query passive reputation databases and defang indicators (`198.51.100[.]78`, `hxxps://example[.]invalid`) inside reports.'
      }
    ]
  },
  {
    id: 'modular-turborepo-guide',
    title: 'Structuring Shared Packages in a TypeScript Turborepo Monorepo',
    category: 'Technical Tutorials',
    date: '2026',
    readTime: '5 min read',
    level: 'Intermediate',
    summary: 'Architectural lessons from organizing `apps/` and `packages/` cleanly for auth, validation, database access, and UI tokens.',
    tags: ['Turborepo', 'TypeScript', 'Monorepo'],
    references: ['Turborepo Documentation'],
    sections: [
      {
        heading: 'Clear Package Contracts',
        body: 'Keeping `packages/validation` and `packages/security` decoupled from Next.js apps lets Super Admin, Merchant Admin, and API services enforce identical rules.'
      }
    ]
  }
];

// Full 30-Day OSINT Curriculum: Days 1-8 completed study notes; Days 9-30 transparently marked Upcoming
window.OSINT_SERIES = [
  { day: 1, topic: 'OSINT Foundations, Ethics & Legal Boundaries', level: 'Beginner', readingTime: '4 min', status: 'Completed', summary: 'Defining passive vs active intelligence, legal authorization limits, OPSEC hygiene, and evidence logging templates.', keyTakeaways: ['Restrict investigations to publicly accessible, authorized information.', 'Document every query timestamp, source URL, and SHA-256 hash of saved artifacts.', 'Use dedicated research environments separate from personal accounts.'], references: ['OSINT Framework (osintframework.com)', 'Berkeley Protocol on Digital Open Source Investigations'] },
  { day: 2, topic: 'Domain Ownership & RDAP / WHOIS Enumeration', level: 'Beginner', readingTime: '5 min', status: 'Completed', summary: 'Inspecting domain registration age, registrar abuse contacts, nameservers, and privacy-proxy indicators for phishing triage.', keyTakeaways: ['Newly registered domains (< 30 days) impersonating brands are high-priority phishing signals.', 'RDAP provides structured JSON responses replacing legacy unstructured WHOIS text.'], references: ['ICANN RDAP Lookup (lookup.icann.org)'] },
  { day: 3, topic: 'DNS Record Analysis (A, MX, TXT, SPF, DMARC)', level: 'Beginner', readingTime: '5 min', status: 'Completed', summary: 'Reading DNS records to verify legitimate mail infrastructure, hosting providers, and domain verification tokens.', keyTakeaways: ['Missing or permissive SPF/DMARC records increase domain spoofing risk.', 'MX and TXT records reveal third-party SaaS mail providers cleanly.'], references: ['RFC 7208 (SPF)', 'RFC 7489 (DMARC)'] },
  { day: 4, topic: 'Certificate Transparency Logs with crt.sh', level: 'Intermediate', readingTime: '5 min', status: 'Completed', summary: 'Using public TLS Certificate Transparency logs to discover subdomains and newly issued lookalike certificates passively.', keyTakeaways: ['Every publicly trusted TLS certificate leaves an append-only CT log entry.', 'SOC teams monitor CT logs for brand impersonation early.'], references: ['crt.sh Certificate Search (crt.sh)'] },
  { day: 5, topic: 'IP Address, ASN & Hosting Reputation Enrichment', level: 'Beginner', readingTime: '4 min', status: 'Completed', summary: 'Mapping unfamiliar source IPs to Autonomous System Numbers (ASNs), ISP vs cloud/VPS hosting, and abuse reputation context.', keyTakeaways: ['Distinguish residential/corporate ISPs from known cloud/VPS egress nodes.', 'Correlate ASN context with AbuseIPDB and VirusTotal reports.'], references: ['Hurricane Electric BGP Toolkit', 'AbuseIPDB Documentation'] },
  { day: 6, topic: 'Defanging IOCs & Writing Structured Threat Briefs', level: 'Beginner', readingTime: '4 min', status: 'Completed', summary: 'Standardizing indicator notation (`hxxps://`, `[.]`), TLP markings, and confidence levels in SOC/OSINT reports.', keyTakeaways: ['Always defang domains, URLs, and IPs in written reports.', 'State confidence (Low / Medium / High) and separate direct evidence from inference.'], references: ['FIRST Traffic Light Protocol (TLP) 2.0'] },
  { day: 7, topic: 'Code Repository & Public Secret Leak Hygiene', level: 'Intermediate', readingTime: '6 min', status: 'Completed', summary: 'Defensive auditing of public developer footprints to prevent accidental `.env` secrets, API keys, or internal hostname exposure.', keyTakeaways: ['Automated secret scanners monitor public commits continuously—never commit `.env` files.', 'Use pre-commit hooks and rotate exposed credentials immediately.'], references: ['OWASP Secrets Management Cheat Sheet'] },
  { day: 8, topic: 'HTTP Headers, Security.txt & Passive Tech Fingerprinting', level: 'Intermediate', readingTime: '5 min', status: 'Completed', summary: 'Understanding how public response headers (`Server`, `CSP`, `HSTS`) and `/.well-known/security.txt` inform defensive posture.', keyTakeaways: ['Missing HSTS, CSP, or X-Content-Type-Options weakens browser-side protections.', 'Publishing `security.txt` gives researchers a sanctioned disclosure channel.'], references: ['RFC 9116 (security.txt)', 'OWASP Secure Headers Project'] },
  { day: 9, topic: 'Search Engine Operators & Passive Indexing Hygiene', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: auditing unintended search engine exposure of staging URLs and directory indexes.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Google Search Central Robots/Noindex Docs'] },
  { day: 10, topic: 'Username & Handle Correlation Ethics', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: distinguishing false-positive handle collisions from verified public attribution.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['OSINT Framework'] },
  { day: 11, topic: 'Email Header Forensics & Authentication Alignment', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: tracing Received hops, SPF, DKIM, and DMARC in phishing investigations.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['RFC 8601 Authentication-Results'] },
  { day: 12, topic: 'Image & Document Metadata (EXIF / PDF Producer) Review', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: inspecting file metadata responsibly and stripping sensitive EXIF data before publishing.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['ExifTool Documentation'] },
  { day: 13, topic: 'Shodan & Censys Attack Surface Awareness', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: understanding passive internet-facing service metadata for defensive asset inventory.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Shodan Documentation'] },
  { day: 14, topic: 'Archived Web Snapshots (Wayback Machine) Analysis', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: comparing historical website states for defacement or phishing-kit timeline checks.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Internet Archive Wayback Machine'] },
  { day: 15, topic: 'Mid-Series Case Study: Lookalike Domain Triage', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: combining RDAP, DNS, crt.sh, and HTTP header inspection on a synthetic case.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['MITRE ATT&CK T1583'] },
  { day: 16, topic: 'Public Breach & Credential Exposure Monitoring Concepts', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: using k-anonymity notification services defensively to trigger password resets.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Have I Been Pwned API Concepts'] },
  { day: 17, topic: 'Malware Hash & Sandbox Report Reading (VirusTotal / Hybrid)', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: interpreting YARA hits, contacted domains, and behavioral sandbox summaries.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['VirusTotal Documentation'] },
  { day: 18, topic: 'Typosquatting & Brand Impersonation Detection', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: permutation monitoring and defensive takedown documentation.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['ICANN Phishing Mitigation Guides'] },
  { day: 19, topic: 'Cloud Storage Misconfiguration Awareness', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: auditing public vs private bucket permissions and signed URL lifetimes.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['OWASP Cloud Security Top 10'] },
  { day: 20, topic: 'BGP, Peering & Infrastructure Pivoting', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: mapping shared hosting and CDN infrastructure responsibly.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Hurricane Electric BGP Toolkit'] },
  { day: 21, topic: 'Open Threat Feeds (AlienVault OTX & Abuse.ch)', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: evaluating indicator age, false positives, and feed confidence.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Abuse.ch / AlienVault OTX'] },
  { day: 22, topic: 'Social Engineering & Pretexting Recognition', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: spotting urgency, authority spoofing, and multi-channel lures.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['NIST Phishing Guidance'] },
  { day: 23, topic: 'Mobile App Store & APK Metadata OSINT', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: verifying official publisher signing certificates vs spoofed mobile apps.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['OWASP MASVS'] },
  { day: 24, topic: 'Geolocation Verification Basics (Public Landmarks)', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: open-source visual verification ethics and satellite cross-referencing.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Bellingcat Online Investigation Toolkit'] },
  { day: 25, topic: 'Automating Passive Lookups with Python', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: querying RDAP and DNS APIs cleanly with rate-limit respect.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['Python `requests` & `dnspython` Docs'] },
  { day: 26, topic: 'Integrating OSINT Enrichment into SOC Playbooks', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: reducing Tier 1 triage time with standardized enrichment checklists.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['MITRE D3FEND'] },
  { day: 27, topic: 'Corporate Attack Surface Auditing Checklist', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: compiling passive DNS, TLS, and header baselines for authorized domains.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['OWASP WSTG Information Gathering'] },
  { day: 28, topic: 'Disinformation & Synthetic Media Verification Basics', level: 'Beginner', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: reverse-image provenance and source corroboration.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['First Draft Verification Handbook'] },
  { day: 29, topic: 'Writing Executive Threat Intelligence Summaries', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: translating technical IOCs into actionable defensive priorities.', keyTakeaways: ['Upcoming study module — scheduled in 30-day curriculum.'], references: ['STIX 2.1 Overview'] },
  { day: 30, topic: 'Capstone: End-to-End Passive OSINT Brief', level: 'Intermediate', readingTime: 'Upcoming', status: 'Upcoming', summary: 'Upcoming module: full documented passive OSINT report combining all 29 study modules.', keyTakeaways: ['Upcoming capstone — scheduled at completion of Days 1–29.'], references: ['Berkeley Protocol'] }
];
