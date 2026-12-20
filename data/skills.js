window.PORTFOLIO_SKILLS = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    domain: 'engineering',
    icon: 'fa-solid fa-desktop',
    description: 'Building responsive, accessible, state-driven interfaces with React, Next.js App Router, and TypeScript.',
    items: [
      { name: 'HTML5 & Semantic Markup', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Portfolio, Trusted HR, ANC Events', related: [{ label: 'ANC Events', url: 'project-detail.html?id=anc-events' }] },
      { name: 'CSS3 & Tailwind CSS', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX, Medico AI, Trusted HR, Brainstax, Clippet AI', related: [{ label: 'CommerceX', url: 'project-detail.html?id=commercex' }] },
      { name: 'JavaScript (ES6+) & TypeScript', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Strict TypeScript across CommerceX, Medico AI, Brainstax, Trusted HR', related: [{ label: 'Medico AI', url: 'project-detail.html?id=medico-ai' }] },
      { name: 'React.js & Next.js (App Router / SSR)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Codnestx, ApnaWebX, CommerceX, Trusted HR, Tri Academy', related: [{ label: 'Trusted HR', url: 'project-detail.html?id=trusted-hr' }] },
      { name: 'Redux Toolkit, Zustand & SWR', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Brainstax (Redux Persist), Medico AI (Zustand), Trusted HR (SWR)', related: [{ label: 'Brainstax', url: 'project-detail.html?id=brainstax' }] }
    ]
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    domain: 'engineering',
    icon: 'fa-solid fa-server',
    description: 'Server-side architecture, asynchronous queues, email automation, and business logic isolation.',
    items: [
      { name: 'Node.js & Express.js', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Codnestx, ApnaWebX, Brainstax backend, DJ Tours backend, Eventlo', related: [{ label: 'DJ Tours', url: 'project-detail.html?id=dj-tours' }] },
      { name: 'Python Development & Desktop Engineering (PySide6 / Qt6)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'NETSHIELD X PySide6 desktop app, Pydantic v2, PyQtGraph, SQLAlchemy SQLite, 58 pytest unit tests', related: [{ label: 'NETSHIELD X', url: 'project-detail.html?id=netshield-x' }] },
      { name: 'Next.js Route Handlers & Server Actions', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Trusted HR (48+ routes), Medico AI APIs', related: [{ label: 'Trusted HR', url: 'project-detail.html?id=trusted-hr' }] },
      { name: 'Background Queues (BullMQ / Redis)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX BullMQ queues, Trusted HR Nodemailer + Redis email queue', related: [{ label: 'CommerceX', url: 'project-detail.html?id=commercex' }] },
      { name: 'Real-Time Channels (Socket.IO)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Eventlo collaborative event & task updates', related: [{ label: 'Eventlo', url: 'project-detail.html?id=eventlo' }] }
    ]
  },
  {
    id: 'database',
    title: 'Database Engineering',
    domain: 'engineering',
    icon: 'fa-solid fa-database',
    description: 'Polyglot database modeling across PostgreSQL/Prisma, Supabase RLS, MongoDB/Mongoose, and Redis.',
    items: [
      { name: 'PostgreSQL & Prisma ORM', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX multi-tenant schema, Eventlo relational model', related: [{ label: 'CommerceX', url: 'project-detail.html?id=commercex' }, { label: 'Eventlo', url: 'project-detail.html?id=eventlo' }] },
      { name: 'Supabase (Postgres, Storage & RLS)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Trusted HR RLS migrations & private signed buckets, CommerceX', related: [{ label: 'Trusted HR', url: 'project-detail.html?id=trusted-hr' }] },
      { name: 'MongoDB & Mongoose', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Brainstax, Medico AI (15+ models), DJ Tours, CommerceX CMS', related: [{ label: 'Brainstax', url: 'project-detail.html?id=brainstax' }] },
      { name: 'Redis (ioredis)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Caching, rate limits, OTP state, distributed locks & email queues', related: [{ label: 'CommerceX', url: 'project-detail.html?id=commercex' }] }
    ]
  },
  {
    id: 'architecture',
    title: 'System Architecture',
    domain: 'engineering',
    icon: 'fa-solid fa-diagram-project',
    description: 'Designing modular monorepos, multi-tenant isolation boundaries, and decoupled client-server systems.',
    items: [
      { name: 'Modular Monorepos (Turborepo)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX workspace separating apps/* and packages/*', related: [{ label: 'Architecture', url: 'system-architecture.html' }] },
      { name: 'Multi-Tenant Isolation Design', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Prisma $extends tenant-scoped client wrapper & Vitest boundaries', related: [{ label: 'CommerceX', url: 'project-detail.html?id=commercex' }] },
      { name: 'Decoupled Client-Server & CMS Architecture', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'DJ Tours, Brainstax, Clippet AI & Tri Academy (Sanity Studio)', related: [{ label: 'Tri Academy', url: 'project-detail.html?id=tri-academy' }] }
    ]
  },
  {
    id: 'api',
    title: 'API Development',
    domain: 'engineering',
    icon: 'fa-solid fa-plug',
    description: 'Contract-driven REST APIs with schema validation, pagination clamping, and error handling.',
    items: [
      { name: 'RESTful API Design & OpenAPI Contracts', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX (@hono/zod-openapi), Trusted HR, Medico AI, DJ Tours', related: [{ label: 'Docs', url: 'technical-documentation.html' }] },
      { name: 'Schema Validation (Zod & express-validator)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX packages/validation & packages/security, DJ Tours', related: [{ label: 'AppSec', url: 'application-security.html' }] },
      { name: 'Third-Party Integrations (Sanity, Firebase, SMTP)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Trusted HR Nodemailer/Firebase, Clippet AI & Tri Academy Sanity', related: [{ label: 'Clippet AI', url: 'project-detail.html?id=clippet-ai' }] }
    ]
  },
  {
    id: 'devops',
    title: 'DevOps and Deployment',
    domain: 'engineering',
    icon: 'fa-solid fa-cubes',
    description: 'Version control, Vercel deployments, environment isolation, and automated test pipelines.',
    items: [
      { name: 'Git & GitHub Workflows', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: '20+ repositories, branching, code reviews at Codnestx & ApnaWebX', related: [{ label: 'Experience', url: 'experience.html' }] },
      { name: 'Vercel Deployment & Environment Hygiene', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Live deployments across Medico AI, DJ Tours, ANC Events, Drona HQ', related: [{ label: 'Medico AI', url: 'project-detail.html?id=medico-ai' }] },
      { name: 'Automated Testing (Vitest & Core Assertions)', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX tenant-isolation Vitest suite, Trusted HR 18/18 tests', related: [{ label: 'Security Labs', url: 'security-projects.html' }] }
    ]
  },
  {
    id: 'appsec',
    title: 'Application Security',
    domain: 'security',
    icon: 'fa-solid fa-shield-halved',
    description: 'Embedding OWASP-aligned controls, RBAC, XSS/SSRF sanitization, and upload hardening directly in code.',
    items: [
      { name: 'Authentication, JWT & RBAC Enforcement', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Trusted HR requireAdmin (401 probes), Eventlo org RBAC, Medico AI middleware', related: [{ label: 'AppSec', url: 'application-security.html' }] },
      { name: 'XSS, SSRF & Prototype Pollution Defenses', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX zodSanitizedHtml & zodSecureUrl, Trusted HR import-schemas', related: [{ label: 'CommerceX', url: 'project-detail.html?id=commercex' }] },
      { name: 'Private Storage, Signed URLs & Magic-Byte Checks', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Trusted HR 60s signed resume URLs & executable upload rejection', related: [{ label: 'Trusted HR', url: 'project-detail.html?id=trusted-hr' }] },
      { name: 'Burp Suite & OWASP ZAP Testing', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'Intercepting proxy & OWASP Top 10 verification labs', related: [{ label: 'Security Labs', url: 'security-labs.html' }] }
    ]
  },
  {
    id: 'soc',
    title: 'Security Operations',
    domain: 'security',
    icon: 'fa-solid fa-bullseye',
    description: 'Tier 1 SOC workflows: alert triage, log correlation, incident classification, and escalation reporting.',
    items: [
      { name: 'SOC Alert Triage & Classification', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'Interactive SOC Dashboard & 10 investigation lab scenarios', related: [{ label: 'SOC Demo', url: 'soc-dashboard.html' }, { label: 'Labs', url: 'security-labs.html' }] },
      { name: 'SIEM Concepts (Splunk, Wazuh, Elastic, Sentinel)', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'SPL/KQL query structure and brute-force correlation studies', related: [{ label: 'SOC Portfolio', url: 'soc-analyst.html' }] },
      { name: 'Endpoint Logs (Sysmon, Windows Event Viewer, Linux)', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'Event IDs 4624/4625/4688/Sysmon ID 1 process analysis', related: [{ label: 'SOC Portfolio', url: 'soc-analyst.html' }] }
    ]
  },
  {
    id: 'network',
    title: 'Network Security',
    domain: 'security',
    icon: 'fa-solid fa-network-wired',
    description: 'Protocol fundamentals, traffic analysis, DNS anomaly detection, and defensive boundary checks.',
    items: [
      { name: 'TCP/IP, DNS, HTTP/HTTPS & TLS Fundamentals', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Backend APIs + NETSHIELD X DNS/IPv6/WebRTC/TLS diagnostic modules (`dnspython`, `ssl`, `psutil`)', related: [{ label: 'NETSHIELD X', url: 'project-detail.html?id=netshield-x' }, { label: 'OSINT', url: 'osint.html' }] },
      { name: 'VPN Protocols, WireGuard & Cryptography Fundamentals', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'NETSHIELD X pure-Python X25519 keygen, AllowedIPs multi-peer config & OpenVPN wrappers', related: [{ label: 'NETSHIELD X', url: 'project-detail.html?id=netshield-x' }] },
      { name: 'Proxy Routing, Secure Networking & Network Monitoring', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'NETSHIELD X HTTP/SOCKS proxy pool, health rotator, kill switch & latency/bandwidth diagnostics', related: [{ label: 'NETSHIELD X', url: 'project-detail.html?id=netshield-x' }] },
      { name: 'Wireshark, Nmap & TCPdump', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'Packet capture inspection and authorized lab port discovery', related: [{ label: 'SOC Portfolio', url: 'soc-analyst.html' }] },
      { name: 'Zeek & Suricata IDS Concepts', level: 'Planned Learning', badgeClass: 'status-planned', evidence: 'Network metadata & signature alerting roadmap', related: [{ label: 'Roadmap', url: 'security-roadmap.html' }] }
    ]
  },
  {
    id: 'threat-intel',
    title: 'Threat Intelligence',
    domain: 'security',
    icon: 'fa-solid fa-magnifying-glass-chart',
    description: 'Passive OSINT enrichment, MITRE ATT&CK mapping, IOC defanging, and reputation analysis.',
    items: [
      { name: 'MITRE ATT&CK & Cyber Kill Chain Mapping', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'Tactic/technique mapping across SOC demo & 10 investigation labs', related: [{ label: 'Threat Intel', url: 'threat-intelligence.html' }] },
      { name: 'OSINT (RDAP, crt.sh, DNS, VirusTotal, AbuseIPDB)', level: 'Currently Learning', badgeClass: 'status-learning', evidence: '30 Days of OSINT study curriculum (Days 1–8 completed)', related: [{ label: '30d OSINT', url: 'osint.html' }] },
      { name: 'AlienVault OTX & Shodan', level: 'Familiar With', badgeClass: 'status-exploring', evidence: 'Passive infrastructure & pulse awareness studies', related: [{ label: 'Threat Intel', url: 'threat-intelligence.html' }] }
    ]
  },
  {
    id: 'forensics',
    title: 'Digital Forensics',
    domain: 'security',
    icon: 'fa-solid fa-hard-drive',
    description: 'Evidence integrity, cryptographic hashing, UTC timeline reconstruction, and Android APK static triage.',
    items: [
      { name: 'Evidence Preservation & Timeline Analysis', level: 'Currently Learning', badgeClass: 'status-learning', evidence: 'NIST SP 800-86 study notes & incident report workflows', related: [{ label: 'Forensics', url: 'digital-forensics.html' }] },
      { name: 'Android Static Analysis (JADX & APKTool)', level: 'Planned Learning', badgeClass: 'status-planned', evidence: 'Planned Android Malware Forensics lab roadmap', related: [{ label: 'Malware Analysis', url: 'malware-analysis.html' }] },
      { name: 'Autopsy, Volatility & FTK Imager', level: 'Planned Learning', badgeClass: 'status-planned', evidence: 'Disk & memory forensics lab curriculum', related: [{ label: 'Forensics', url: 'digital-forensics.html' }] }
    ]
  },
  {
    id: 'automation',
    title: 'Security Automation',
    domain: 'security',
    icon: 'fa-solid fa-terminal',
    description: 'Scripting log parsers, security checks, and automated validation tooling.',
    items: [
      { name: 'Node.js & TypeScript Security Scripting', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'CommerceX security-check.js & Vitest tenant-isolation suite', related: [{ label: 'Security Projects', url: 'security-projects.html' }] },
      { name: 'Python Security Automation & Pytest Tooling', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'NETSHIELD X diagnostics & 58-test Pytest suite + log-parsing study', related: [{ label: 'NETSHIELD X', url: 'project-detail.html?id=netshield-x' }, { label: 'Security Projects', url: 'security-projects.html' }] }
    ]
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence Integration',
    domain: 'engineering',
    icon: 'fa-solid fa-brain',
    description: 'Building guarded generative AI workflows, document parsing, and vector search pipelines.',
    items: [
      { name: 'Genkit & Google GenAI', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'Medico AI conversational wellness flows & symptom normalization', related: [{ label: 'Medico AI', url: 'project-detail.html?id=medico-ai' }] },
      { name: 'AI Safety Guardrails & Document Parsing', level: 'Hands-on Experience', badgeClass: 'status-completed', evidence: 'RED_FLAG_KEYWORDS emergency guard, pdf-parse & mammoth summaries', related: [{ label: 'Medico AI', url: 'project-detail.html?id=medico-ai' }] }
    ]
  }
];
