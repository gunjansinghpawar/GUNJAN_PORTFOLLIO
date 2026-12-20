window.SECURITY_PROJECTS = [
  {
    id: 'netshield-x-network-lab',
    title: 'NETSHIELD X — Network Privacy, Proxy Mesh & WireGuard Security Lab',
    category: 'Network Security & VPN Engineering',
    status: 'Active Development / Research',
    statusClass: 'status-progress',
    repoUrl: null,
    objective: 'Explore WireGuard multi-peer topologies, Curve25519 key generation, HTTP/SOCKS proxy health routing, and transparent DNS/IPv6/WebRTC/TLS privacy diagnostics inside a modular Python + PySide6 desktop lab.',
    scope: 'Private repository `gunjansinghpawar/Netsheild-X` (inspected locally: `app/`, `core/`, `vpn/`, `security/`, `database/`, `ui/`, `tests/test_core.py`). Zero secrets or real keys exposed.',
    environment: 'Python 3.12+ (tested on 3.14.7), PySide6 6.11.2, cryptography, httpx/aiohttp/python-socks, SQLAlchemy 2.0 SQLite, dnspython, psutil, Pytest 9.2.0.',
    tools: ['Python 3', 'PySide6', 'WireGuard / X25519', 'OpenVPN wrapper', 'SQLAlchemy SQLite', 'Pytest (58 Passed)'],
    methodology: [
      'Generated Curve25519 keypairs natively in Python (`x25519.X25519PrivateKey`) with masked config previews (`key[:4]...key[-4:]`) and multi-peer server/client `.conf` export.',
      'Built `ConnectionManager` + `ConnectionStateMachine` + `GlobalEventBus` coordinating `ProxyPool`/`ProxyRotator` states and an application-level Kill Switch.',
      'Implemented self-bounded DNS, IPv6 reachability, WebRTC ICE inspection, and Python `ssl` TLS metadata checks with explicit non-anonymity disclaimers.'
    ],
    evidence: 'Locally executed `python -m pytest -v`: 58 collected, 58 passed in 1.53s covering validators, proxy engine/pool/rotator, demo IP detector, privacy score weights/disclaimers, SQLite CRUD, WireGuard X25519/multi-peer generation, and connection manager kill switch.',
    findings: [
      'App-level diagnostics and unit tests verify core config validation, key generation, and failover states cleanly; live OS WireGuard kernel tunnels require native `wg` binaries and elevated OS privileges.'
    ],
    recommendations: [
      'Add optional strict TLS certificate toggle (`verify=True`) in `test_proxy_sync()` and expand `pytest-qt` GUI regression tests.'
    ],
    sanitizedSnippet: `# Verified key masking & educational score disclaimer pattern\n# PrivateKey masked in UI: key[:4] + "..." + key[-4:]\n# PrivacyScore.disclaimer: "does NOT guarantee anonymity or complete privacy"`,
    mitreMapping: ['Encrypted Tunneling & Egress Filtering Study', 'DNS / IPv6 / WebRTC Leak Diagnostics'],
    lessonsLearned: 'Transparent scope disclaimers and separation between pure-Python crypto/config modeling and OS-level kernel tunneling keep security engineering honest and testable.'
  },
  {
    id: 'commercex-tenant-isolation',
    title: 'Multi-Tenant Isolation, XSS & SSRF Security Controls (CommerceX)',
    category: 'AppSec & Tenant Isolation',
    status: 'Verified Implementation',
    statusClass: 'status-completed',
    repoUrl: 'https://github.com/gunjansinghpawar/Multi-Tenant-Ecommerce-SaaS/blob/main/tests/security/tenant-isolation.test.ts',
    objective: 'Prevent cross-tenant IDOR, XSS, and cloud-metadata SSRF vulnerabilities in a multi-tenant ecommerce SaaS workspace.',
    scope: 'Public monorepo `Multi-Tenant-Ecommerce-SaaS` (`packages/database`, `packages/security/src/index.ts`, `tests/security/tenant-isolation.test.ts`, `scripts/security-check.js`).',
    environment: 'Turborepo TypeScript workspace, Vitest, Prisma `$extends`, `sanitize-html`, Zod.',
    tools: ['Vitest', 'Prisma Client Extensions', 'Zod', 'sanitize-html', 'Node.js security-check.js'],
    methodology: [
      'Wrapped Prisma queries inside `createTenantScopedClient` (`$extends.$allModels.$allOperations`) to inject `tenantId` automatically.',
      'Built `zodSanitizedHtml` and `zodSecureUrl` in `packages/security/src/index.ts` rejecting `localhost`, `169.254.169.254`, and private RFC 1918 IPs.',
      'Verified Prisma query scoping using Vitest in `tests/security/tenant-isolation.test.ts` (`npm run test:security`).'
    ],
    evidence: 'Verified directly in commit `84fb16e`: `tests/security/tenant-isolation.test.ts` and `packages/security/src/index.ts`.',
    findings: [
      'ORM-level interception prevents human-error `tenantId` omissions across standard queries.',
      'URL validation blocks cloud metadata SSRF vectors before outbound webhook calls.'
    ],
    recommendations: [
      'Pair ORM-level scoping with PostgreSQL Row-Level Security (RLS) policies in Supabase.',
      'Enable automated `npm audit --audit-level=high` inside CI workflows.'
    ],
    sanitizedSnippet: `// Verified excerpt from packages/security/src/index.ts\nexport const zodSecureUrl = z.string().url().refine((url) => {\n  const parsed = new URL(url);\n  if (['localhost', '127.0.0.1', '::1', '0.0.0.0'].includes(parsed.hostname)) return false;\n  if (parsed.hostname === '169.254.169.254') return false;\n  if (parsed.hostname.match(/^(10\\.|192\\.168\\.|172\\.(1[6-9]|2[0-9]|3[0-1])\\.)/)) return false;\n  return ['http:', 'https:'].includes(parsed.protocol);\n});`,
    mitreMapping: ['T1190 Exploit Public-Facing Application (Preventive)', 'CWE-639 IDOR', 'CWE-918 SSRF', 'CWE-79 XSS'],
    lessonsLearned: 'Centralizing tenant scoping and sanitization inside shared packages enforces security uniformly across all apps.'
  },
  {
    id: 'trusted-hr-appsec',
    title: 'RBAC, Private Storage Signed URLs & Upload Hardening (Trusted HR)',
    category: 'AppSec & Data Protection',
    status: 'Verified Implementation',
    statusClass: 'status-completed',
    repoUrl: null,
    objective: 'Protect sensitive candidate resumes, profile photos, and admin endpoints against unauthenticated enumeration and spoofed uploads.',
    scope: 'Private repository `hetvora-website-development` (verified locally at commit `921bd1d` without exposing private client data).',
    environment: 'Next.js App Router, Supabase PostgreSQL + RLS + Private Storage, Redis, `sanitize-html`.',
    tools: ['Supabase RLS & Signed URLs', 'Magic-Byte File Validation', 'timingSafeEqual', 'tests/core.test.mjs'],
    methodology: [
      'Guarded all admin routes with `requireAdmin` and candidate routes with `getAuthenticatedCandidate()`.',
      'Configured `candidate-profile-images` and resume storage with `public: false` and short-lived signed URLs (60s for admin resume downloads).',
      'Implemented magic-byte + MIME checks rejecting `.exe` uploads (`400`) and prototype-pollution guards in bulk CSV/Excel imports.'
    ],
    evidence: 'Verified in `SECURITY_AND_PERMISSIONS.md` & `FEATURE_VERIFICATION_MATRIX.md`: 11/11 unauthenticated probes returned `401`; `18/18` core tests passed.',
    findings: [
      'Live HTTP probes confirmed unauthenticated requests to `/api/admin/resume` and verification endpoints returned `401` and wrong `CRON_SECRET` returned `401`.'
    ],
    recommendations: ['Run external post-deploy SMTP and HTTPS push notification smoke tests after production rollout.'],
    sanitizedSnippet: `// Verified security design pattern (Trusted HR)\n// Private bucket: public: false, max 5MB, magic-byte validation\n// Admin resume endpoint returns 401 before UUID validation when unauthenticated\n// Authorized callers receive short-lived 60s signed URLs`,
    mitreMapping: ['CWE-434 Unrestricted File Upload (Mitigated)', 'CWE-284 Improper Access Control (Mitigated)'],
    lessonsLearned: 'Ordering auth checks before parameter validation and validating magic bytes blocks common API and upload abuses.'
  },
  {
    id: 'api-auth-hardening-review',
    title: 'Authentication, CORS, Rate-Limiting & Cookie Hardening Audit',
    category: 'Web & API Security',
    status: 'Verified Defensive Review',
    statusClass: 'status-completed',
    repoUrl: 'https://github.com/gunjansinghpawar/backend-djtoursandtravels',
    objective: 'Audit authentication middleware, CORS origin allowlists, rate limiting, and session cookie attributes across public repositories.',
    scope: 'Public repos: `backend-djtoursandtravels` (`7ffacc9`), `brainstax` (`2250c2c`), `medico-ai` (`761ac20`), `Cookie-Setup`.',
    environment: 'Express.js (`helmet`, `express-rate-limit`, `express-validator`, `winston`), Next.js `middleware.ts`.',
    tools: ['Helmet', 'express-rate-limit', 'express-validator', 'bcryptjs', 'jsonwebtoken', 'Winston'],
    methodology: [
      'Verified `backend-djtoursandtravels` middleware stack (`helmet`, `express-rate-limit`, `winston`).',
      'Audited `brainstax/backend/server.ts` explicit CORS origin allowlist (`credentials: true`).',
      'Reviewed `medico-ai/src/middleware.ts` `refreshToken` cookie verification and `healthSafety.ts` emergency guardrails.',
      'Audited `Cookie-Setup/src/index.ts` noting omission of `HttpOnly` flag for sensitive auth tokens.'
    ],
    evidence: 'Verified directly across commit `7ffacc9`, `2250c2c`, and `761ac20`.',
    findings: [
      '`backend-djtoursandtravels` and `brainstax` enforce explicit CORS/header/rate controls.',
      '`Cookie-Setup` utility requires `HttpOnly` + opaque server-signed tokens before use as session authentication.'
    ],
    recommendations: ['Always enforce `HttpOnly; Secure; SameSite=Lax` on session cookies and rotate environment secrets routinely.'],
    sanitizedSnippet: `// brainstax/backend/server.ts verified CORS allowlist pattern\nconst allowedOrigins = ["http://localhost:3000", "http://localhost:5173", process.env.FRONTEND_URL || ""];\n// Rejects unlisted origins cleanly before route execution`,
    mitreMapping: ['T1539 Steal Web Session Cookie (Mitigation)', 'T1110 Brute Force (Rate Limiting)'],
    lessonsLearned: 'Self-auditing earlier codebases builds sharp AppSec instincts.'
  },
  {
    id: 'osint-30-days-study',
    title: 'OSINT Investigation Series (30 Days of OSINT)',
    category: 'OSINT & Threat Intelligence',
    status: 'In Progress',
    statusClass: 'status-progress',
    repoUrl: null,
    objective: 'Build disciplined, ethical passive OSINT workflows for SOC enrichment and threat intelligence reporting.',
    scope: 'Public passive data sources only (RDAP, DNS/SPF/DMARC, crt.sh, BGP/ASN, reputation feeds); Days 1–8 completed study notes, Days 9–30 upcoming.',
    environment: 'Documented in `osint.html` and `security-research.html`.',
    tools: ['ICANN RDAP', 'crt.sh', 'DNS / SPF / DMARC', 'VirusTotal', 'AbuseIPDB'],
    methodology: ['Collect passive infrastructure telemetry without scanning unauthorized targets.', 'Defang all IOCs and cite primary technical references.'],
    evidence: 'Days 1–8 study notes published in `osint.html`; Days 9–30 marked upcoming.',
    findings: ['Certificate Transparency logs and DNS TXT/SPF records rapidly expose lookalike phishing infrastructure.'],
    recommendations: ['Always separate observed facts from analyst hypotheses in intelligence reports.'],
    sanitizedSnippet: `# Defanged IOC convention used in series\nhxxps://auth-sync-portal[.]example.invalid | 203.0.113[.]45`,
    mitreMapping: ['T1596 Search Open Technical Databases'],
    lessonsLearned: 'Structured OSINT accelerates Tier 1 alert enrichment.'
  },
  // Planned Projects / Research Roadmap
  {
    id: 'sentinel-x-honeypot',
    title: 'SENTINEL X — Multi-Service Honeypot & Security Monitoring',
    category: 'Planned Project / Deception',
    status: 'Planned Project',
    statusClass: 'status-planned',
    repoUrl: null,
    objective: 'Design an isolated multi-service honeypot (SSH/HTTP banner simulation) feeding structured JSON logs into a defensive monitoring dashboard with exportable reports.',
    scope: 'Planned isolated VM/container lab only — not yet implemented or published as a completed repository.',
    environment: 'Planned: Isolated Docker / Linux host-only lab, Python asyncio/socket listeners, JSONL logger, local dashboard.',
    tools: ['Python 3 (Planned)', 'Docker Host-Only Network', 'JSONL Telemetry'],
    methodology: ['Simulate lightweight service banners in isolated lab.', 'Capture connection metadata and brute-force patterns safely.', 'Generate exportable defensive investigation summaries.'],
    evidence: 'Planned Project entry — no fabricated repository or telemetry claims.',
    findings: ['Pending implementation in isolated home lab.'],
    recommendations: ['Restrict honeypot listeners to isolated networks with zero outbound pivoting capability.'],
    sanitizedSnippet: `# Planned Architecture: SENTINEL X\n[Isolated Lab Probe] -> [Python Multi-Service Listener] -> [JSONL Log Store] -> [Defensive Admin Dashboard]`,
    mitreMapping: ['T1595 Active Scanning', 'T1110 Brute Force'],
    lessonsLearned: 'Outlined transparently under Planned Projects pending verified implementation.'
  },
  {
    id: 'android-malware-forensics',
    title: 'Android Malware Forensics & APK Static Analysis Lab',
    category: 'Planned Project / Mobile Forensics',
    status: 'Planned Project',
    statusClass: 'status-planned',
    repoUrl: null,
    objective: 'Conduct structured static APK analysis covering `AndroidManifest.xml`, permissions, suspicious network indicators, and defensive recommendations.',
    scope: 'Planned isolated VM lab using benign sample APKs and authorized open-source test binaries.',
    environment: 'Planned: Isolated Linux VM with JADX, APKTool, and SHA-256 evidence hashing.',
    tools: ['JADX (Planned)', 'APKTool (Planned)', 'AndroidManifest.xml Review'],
    methodology: ['Hash APK artifact (SHA-256).', 'Decode manifest and inspect permissions/exported components.', 'Identify hardcoded cleartext HTTP endpoints or suspicious network indicators.'],
    evidence: 'Planned Project entry — documented in `malware-analysis.html`.',
    findings: ['Pending isolated lab execution.'],
    recommendations: ['Enforce `usesCleartextTraffic="false"`, least-privilege permissions, and disable unnecessary exported components.'],
    sanitizedSnippet: `# Planned Android Static Triage Pipeline\nsha256sum sample.apk -> apktool d sample.apk -> inspect AndroidManifest.xml -> jadx review`,
    mitreMapping: ['T1437 Mobile Application Layer Protocol', 'T1636 Protected User Data'],
    lessonsLearned: 'Listed transparently as a Planned Project.'
  },
  {
    id: 'planned-security-lab-suite',
    title: 'Additional Security Lab Roadmap (10 Planned Modules)',
    category: 'Planned Project / Research Roadmap',
    status: 'Planned Project',
    statusClass: 'status-planned',
    repoUrl: null,
    objective: 'Structured backlog of hands-on defensive labs planned for upcoming MCA semesters and GitHub publication.',
    scope: 'Planned Modules: (1) Authentication Log Analyzer, (2) SIEM Detection Lab, (3) Phishing Email Analyzer, (4) Network Traffic Analysis Lab, (5) File Integrity Monitoring, (6) IOC Enrichment Dashboard, (7) Application Security Assessment, (8) Incident Response Simulator, (9) Security Log Visualization, (10) Vulnerability Management Dashboard.',
    environment: 'Planned local Python, Wazuh/Splunk, Wireshark, and OWASP ZAP lab setups.',
    tools: ['Python', 'Splunk / Wazuh', 'Wireshark', 'OWASP ZAP'],
    methodology: ['Implement each lab incrementally in isolated environments.', 'Publish verified code and sanitized write-ups to GitHub upon completion.'],
    evidence: 'Interactive simulation prototypes for SOC triage and 10 investigation scenarios are already live in `soc-dashboard.html` and `security-labs.html`.',
    findings: ['Roadmap tracked honestly—no planned tools are claimed as completed external deployments.'],
    recommendations: ['Prioritize Authentication Log Analyzer and Phishing Email Analyzer as the first two Python CLI/web repos.'],
    sanitizedSnippet: `# Roadmap Priority Queue\n[1] Auth Log Analyzer (Python) -> [2] Phishing Header Parser -> [3] Wazuh FIM Lab`,
    mitreMapping: ['SOC Tier 1 / Detection Engineering Progression'],
    lessonsLearned: 'Separating shipped work from roadmap goals maintains recruiter trust.'
  }
];
