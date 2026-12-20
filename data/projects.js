window.PORTFOLIO_PROJECTS = [
  {
    id: 'commercex',
    legacyIds: ['elite-store', 'gunjan-elite-store'],
    title: 'CommerceX | Enterprise Multi-Tenant Ecommerce SaaS',
    shortTitle: 'CommerceX',
    category: 'Enterprise SaaS / Full-Stack / Backend Architecture',
    filterGroup: 'saas',
    featured: true,
    priority: 1,
    status: 'In Progress',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2026',
    role: 'Full-Stack & Systems Architect',
    contribution: 'Architected the Turborepo workspace boundaries, polyglot database layer (PostgreSQL/Prisma + MongoDB + Redis), Prisma tenant-scoped client extension, Zod XSS/SSRF validators, and Vitest tenant-isolation security tests.',
    thumbnail: 'assets/gunjanelitestore.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/Multi-Tenant-Ecommerce-SaaS',
    liveUrl: null,
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'MongoDB', 'Redis', 'BullMQ', 'Supabase', 'Turborepo', 'Zod', 'Vitest'],
    executiveSummary: 'Enterprise multi-tenant ecommerce SaaS workspace isolating Super Admin, Merchant Admin, and Tenant Storefront applications across strict PostgreSQL, MongoDB, and Redis data boundaries with automated tenant-isolation tests.',
    summary: 'An enterprise-oriented multi-tenant ecommerce SaaS monorepo with isolated Super Admin, Merchant Admin, and Storefront portals backed by PostgreSQL/Prisma, MongoDB, Redis, XSS/SSRF validators, and Vitest tenant-isolation tests.',
    overview: 'CommerceX is structured as a modular Turborepo monorepo designed to power independent online storefronts from a single multi-tenant platform. Each core capability—authentication, tenant context resolution, RBAC permissions, domain services, and visual page building—is isolated into shared workspace packages.',
    problem: 'Multi-tenant SaaS ecommerce platforms risk cross-tenant data leakage (IDOR), tightly coupled monolithic codebases, and relational schema bloat when mixing transactional commerce records with customizable CMS themes.',
    goals: [
      'Enforce strict tenant isolation at the ORM/repository boundary so merchant queries cannot leak across tenants.',
      'Separate transactional commerce truth (PostgreSQL) from flexible CMS/theme documents (MongoDB) and volatile coordination state (Redis).',
      'Provide dedicated portals for Platform Super Admins, Merchant Admins, and Tenant Storefronts inside one Turborepo workspace.',
      'Protect rich-text and external URL inputs against XSS and SSRF while verifying tenant scoping via automated tests.'
    ],
    architecture: 'Multi-app Turborepo monorepo (`apps/super-admin`, `apps/admin-panel`, `apps/storefront`, `apps/api`, `apps/marketing-site`, `apps/documentation`) supported by 20+ workspace packages (`packages/auth`, `packages/database`, `packages/tenant`, `packages/security`, `packages/services`, `packages/builder`, `packages/cache`, `packages/queue`, `packages/validation`).',
    frontendArchitecture: 'Next.js 15 & React 19 apps sharing design tokens from `packages/ui`, drag-and-drop builder state via `@dnd-kit` + `zundo`, and Zustand client stores.',
    backendArchitecture: 'Domain service layer (`packages/services`), repository abstraction (`packages/repositories`), Hono/Zod OpenAPI contracts, and BullMQ asynchronous job queues coordinated via `ioredis`.',
    architectureNodes: [
      { label: 'Client Portals', title: 'Super Admin, Merchant & Storefront', desc: 'Next.js 15 & React 19 apps sharing packages/ui and Zustand/Zundo builder state.' },
      { label: 'Security & Tenant Layer', title: 'Auth, Tenant Context & SSRF/XSS Guards', desc: 'packages/auth, packages/tenant, and packages/security (zodSanitizedHtml, zodSecureUrl).' },
      { label: 'Transactional Truth', title: 'PostgreSQL + Prisma ORM', desc: 'Supabase PostgreSQL stores Tenants, Memberships, AuditLogs, Products, Orders, and Payments.' },
      { label: 'CMS & Volatile Store', title: 'MongoDB + Redis + BullMQ', desc: 'MongoDB stores CMS/theme blocks; Redis handles caching, rate limits, OTP state, sessions, and BullMQ.' }
    ],
    dataArchitecture: 'Polyglot persistence boundary: Supabase PostgreSQL (Prisma `schema.prisma` with `Tenant`, `Membership`, `AuditLog`, `Session`, `Product`, `Order`, `Payment`) serves as the authoritative transactional store; MongoDB (Mongoose) handles CMS documents and page-builder revisions without duplicating transactional truth; Redis (`ioredis`) manages caching, OTPs, rate limits, distributed locks, and BullMQ queues.',
    apiStructure: 'Modular `apps/api` endpoints paired with shared Zod input schemas (`packages/validation`) and tenant-scoped repository wrappers.',
    authWorkflow: 'Authentication packages (`packages/auth`, `@supabase/ssr`) establish verified session & membership scope (`RoleScope: PLATFORM | TENANT`) before domain services execute tenant-scoped queries.',
    securityEngineering: {
      implementedControls: [
        'Prisma `$extends` wrapper (`createTenantScopedClient`) automatically injecting `tenantId` filters across model operations.',
        'XSS sanitization primitive (`zodSanitizedHtml` via `sanitize-html`) and SSRF URL validator (`zodSecureUrl` blocking `localhost`, `127.0.0.1`, `169.254.169.254`, and private RFC 1918 ranges in `packages/security/src/index.ts`).',
        'Structured `AuditLog` and `Session` schema models plus Redis-backed rate limiting and OTP state.'
      ],
      testedControls: [
        'Unit-tested `createTenantScopedClient` operation interception for `findFirst` and `update` in `tests/security/tenant-isolation.test.ts` via Vitest (`npm run test:security`).',
        'Baseline repository check script (`scripts/security-check.js`) and workspace type-check (`turbo run type-check`).'
      ],
      proposedImprovements: [
        'Pair ORM-level scoping with PostgreSQL Row-Level Security (RLS) policies in Supabase for database-layer defense in depth.',
        'Add signed webhook verification tests and automated CI `npm audit --audit-level=high` enforcement.'
      ]
    },
    security: 'Implements defense-in-depth tenant isolation via Prisma `$extends` (`createTenantScopedClient`), Zod XSS/SSRF sanitization (`packages/security/src/index.ts`), Redis rate limiting, and Vitest tenant-isolation security tests.',
    modules: [
      'Multi-tenant context resolution & Prisma $extends isolation wrapper',
      'Super Admin portal (apps/super-admin) & Merchant Admin portal (apps/admin-panel)',
      'Tenant Storefront (apps/storefront) & Drag-and-Drop CMS Theme Builder (packages/builder)',
      'XSS & SSRF input sanitization package (packages/security)',
      'Redis caching, OTP/session coordination & BullMQ queues',
      'Vitest security test suite (tests/security/tenant-isolation.test.ts)'
    ],
    challenges: [
      'Preventing accidental cross-tenant reads or updates when developers write repository queries.',
      'Coordinating schema boundaries between relational PostgreSQL entities and flexible MongoDB page-builder documents.',
      'Unit-testing Prisma `$extends` query interception cleanly without live database roundtrips.'
    ],
    decisions: [
      'Adopted Turborepo workspaces to enforce clear dependency boundaries between apps and shared packages.',
      'Built `createTenantScopedClient` and verified interception behavior via Vitest.',
      'Placed CMS/theme blocks in MongoDB rather than overloading relational tables.'
    ],
    testing: 'Includes Vitest security unit tests (`vitest run tests/security`), `scripts/security-check.js`, TypeScript type checking, and ESLint.',
    limitations: 'Platform is under active development (`In Progress`); no public live production URL is deployed yet.',
    screenshots: ['assets/gunjanelitestore.webp', 'assets/projects/commercex.svg'],
    futureImprovements: [
      'Expand end-to-end integration tests across storefront checkout and webhook idempotency flows.',
      'Publish live staging deployments and enforce automated CI security gates.'
    ]
  },
  {
    id: 'trusted-hr',
    legacyIds: ['hetvora'],
    title: 'Trusted HR Consultancy | Recruitment Management Platform',
    shortTitle: 'Trusted HR Consultancy',
    category: 'Recruitment / CRM / Business Automation',
    filterGroup: 'saas',
    featured: true,
    priority: 2,
    status: 'Completed',
    visibility: 'Private Repository',
    visualType: 'Project Screenshot',
    year: '2025–2026',
    role: 'Full-Stack Developer',
    contribution: 'Engineered public recruitment pages, candidate intake & resume parsing workflows, admin CRM endpoints, private Supabase storage signed URLs, Redis-backed email queueing, and technical SEO.',
    thumbnail: 'assets/trusted-hr-consultancy.webp',
    githubUrl: null,
    repoNote: 'Private Client Repository (hetvora-website-development — inspected locally with zero secrets exposed)',
    liveUrl: null,
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'SWR', 'Nodemailer', 'Redis (ioredis)', 'Firebase', 'sanitize-html'],
    executiveSummary: 'Production-oriented recruitment consultancy website and internal Admin CRM unifying job listings, candidate application tracking, private resume storage, employer inquiry intake, and automated email queues.',
    summary: 'A recruitment consultancy platform and internal Admin CRM featuring SEO-ready job listings, candidate resume uploads in private storage, signed URL access, Redis-backed email queues, and role-restricted admin endpoints.',
    overview: 'Trusted HR Consultancy pairs an SEO-focused public recruitment website (`/opportunities`, `/apply`, `/register`, `/employers`, `/industries/[slug]`) with an internal recruiter Admin CRM (`/admin`) to manage job postings, candidate verification, interview tracking, email campaigns, and live chat.',
    problem: 'Recruitment consultancies frequently struggle with fragmented spreadsheets, unsecured email resume attachments, and slow manual candidate follow-ups.',
    goals: [
      'Deliver an SEO-friendly public job board and industry landing pages.',
      'Centralize candidate applications, resume parsing, and interview tracking inside an Admin CRM.',
      'Secure candidate resumes and profile photos inside private storage buckets served strictly via short-lived signed URLs.',
      'Automate email campaigns and visitor/candidate notifications via Nodemailer and Redis queues.'
    ],
    architecture: 'Next.js App Router full-stack application backed by Supabase PostgreSQL & Storage, `ioredis` caching/queues, Nodemailer SMTP transport, Firebase push/chat integrations, and SWR client revalidation.',
    frontendArchitecture: 'Next.js App Router pages with Tailwind CSS, ShadCN UI primitives, SWR data hooks, live chat widget, and read-only candidate application tracking (`/notifications`).',
    backendArchitecture: 'Next.js Route Handlers (`app/api/admin/*`, `app/api/candidate-applications`, `app/api/employer-inquiries`, `app/api/parse-resume`, `app/api/cron`, `app/api/chat`) enforcing server-side RBAC and input sanitization.',
    architectureNodes: [
      { label: 'Public Web & SEO', title: 'Job Listings & Intake Forms', desc: '48+ built routes including /opportunities, /apply, /employers, and 10 SSG industry pages.' },
      { label: 'Admin CRM & RBAC', title: 'Recruiter Management Console', desc: 'requireAdmin middleware guards job CRUD, bulk CSV/Excel import, candidate verification, and CRM leads.' },
      { label: 'Private Storage', title: 'Supabase Buckets + Signed URLs', desc: 'Private resume and photo buckets (60s signed URLs) with MIME & magic-byte validation.' },
      { label: 'Async Messaging', title: 'Redis + Nodemailer + Firebase', desc: 'Queued SMTP campaigns, CRON_SECRET timingSafeEqual guards, and Firebase live notifications.' }
    ],
    dataArchitecture: 'Supabase PostgreSQL tables with Row-Level Security (RLS) migrations (`supabase/migrations/`) tracking jobs, candidates, applications, interviews, employer inquiries, verification records, email templates, and audit logs.',
    apiStructure: 'Dedicated API routes separating public endpoints (`/api/public/jobs`, `/api/chat`, `/api/contact-messages`) from authenticated candidate (`/api/notifications`) and admin (`/api/admin/*`) endpoints.',
    authWorkflow: 'Admin routes enforce `requireAdmin` (`app_metadata.role === "admin"` / verified recruiter roles); candidate `/notifications` uses HMAC-verified email + reference cookie (`getAuthenticatedCandidate()`).',
    securityEngineering: {
      implementedControls: [
        'Admin RBAC (`requireAdmin`) protecting `/admin/*` and `/api/admin/*`; candidate portal endpoints scoped strictly to the signed-in candidate record.',
        'Private Supabase storage (`public: false`) for resumes and `candidate-profile-images` (5 MB limit) served only via short-lived signed URLs (60s for admin resume access).',
        'Executable spoofing & XSS protection: `validateCandidatePhotoFile` magic-byte checks, `/api/parse-resume` rejecting `.exe` uploads, `sanitize-html`, prototype-pollution guards in `lib/import-schemas.ts`, and `timingSafeEqual` on `CRON_SECRET`.',
        'RLS policies and audit metadata (`verified_by`, `verified_at`) recorded on candidate verification actions.'
      ],
      testedControls: [
        'Verified `18/18` assertions in `tests/core.test.mjs`, TypeScript check (`npx tsc --noEmit`), and `48/48` Next.js page build.',
        'Live production-build HTTP probe confirmed `11/11` unauthenticated photo/verification endpoints and `/api/admin/resume` returned `401`, wrong `CRON_SECRET` returned `401`, and `/admin` redirected `307`.'
      ],
      proposedImprovements: [
        'Add self-service employer portal login/dashboard and candidate profile/resume re-upload if scoped for Phase 2 (currently intentionally Admin-only).',
        'Execute external post-deploy SMTP inbox and live HTTPS Firebase push receipt smoke tests.'
      ]
    },
    security: 'Verified `requireAdmin` RBAC (returning 401 unauthenticated), private Supabase storage with 60s signed URLs, magic-byte upload checks, `sanitize-html`, RLS migrations, and `timingSafeEqual` cron authorization.',
    modules: [
      'Public consultancy site, 10 SSG industry pages, and searchable/filterable job board',
      'Candidate registration, resume parsing, and read-only application/interview tracking (/notifications)',
      'Employer hiring inquiry intake and live chat widget',
      'Admin CRM with bulk CSV/Excel import, candidate verification, and email campaign queues',
      'Private file storage and operational activity logging'
    ],
    challenges: [
      'Ensuring candidate resumes and photos cannot be enumerated via public storage URLs.',
      'Preventing prototype pollution and malformed spreadsheet payloads during admin bulk imports.',
      'Keeping portfolio claims strictly accurate (no fabricated employer dashboard or blog module).'
    ],
    decisions: [
      'Kept resume and photo buckets private (`public: false`) with server-generated signed URLs.',
      'Used Redis and cron queue reclamation for reliable Nodemailer campaign delivery.',
      'Documented implemented vs unimplemented scope transparently in `FEATURE_VERIFICATION_MATRIX.md`.'
    ],
    testing: 'TypeScript check (`tsc --noEmit`), `18/18` unit assertions, `48/48` Next.js build routes, and `11/11` unauthenticated HTTP `401` endpoint probes verified.',
    limitations: 'No standalone `/employer-dashboard`, no candidate self-edit/re-upload portal, and no `/blog` routes exist in the current codebase (managed internally by Admin CRM). Repository remains private.',
    screenshots: ['assets/trusted-hr-consultancy.webp', 'assets/projects/trusted-hr.svg'],
    futureImprovements: [
      'Build authenticated employer inquiry tracking portal if requested in a future release.',
      'Add end-to-end Playwright browser tests for Admin CRM workflows.'
    ]
  },
  {
    id: 'brainstax',
    legacyIds: [],
    title: 'Brainstax | Enterprise ERP Dashboard',
    shortTitle: 'Brainstax ERP',
    category: 'ERP / Business Management / Full-Stack',
    filterGroup: 'fullstack',
    featured: true,
    priority: 3,
    status: 'Completed',
    visibility: 'Public Repository',
    visualType: 'Architecture Illustration',
    year: '2025',
    role: 'Full-Stack Developer',
    contribution: 'Built Next.js 16 + Redux Toolkit ERP dashboard views and Express/TypeScript/MongoDB backend routes, JWT authentication, bcryptjs password hashing, and CORS origin controls.',
    thumbnail: 'assets/projects/brainstax.svg',
    githubUrl: 'https://github.com/gunjansinghpawar/brainstax',
    liveUrl: null,
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Redux Toolkit', 'Redux Persist', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs', 'Tailwind CSS'],
    executiveSummary: 'Enterprise resource planning dashboard built with Next.js 16, Redux Toolkit, and an Express/MongoDB backend for Super Admin workflows, company administration, employee records, and user CRUD.',
    summary: 'An ERP-style dashboard built with Next.js 16, TypeScript, Redux Toolkit, and an Express/MongoDB backend for Super Admin workflows, company records, employee management, and JWT/RBAC user CRUD.',
    overview: 'Brainstax centralizes organizational management—Super Admin governance, company administration, employee records, and user CRUD—inside a persistent Redux Toolkit frontend connected to a TypeScript Express/MongoDB backend.',
    problem: 'Growing organizations often track company profiles, employee records, and user roles across disconnected tools without consistent state or RBAC boundaries.',
    goals: [
      'Provide unified Super Admin, company, employee, and user management views.',
      'Enforce JWT authentication, bcryptjs password hashing, and explicit CORS origin allowlists.',
      'Keep administrative dashboard state consistent across navigation via Redux Toolkit and Redux Persist.'
    ],
    architecture: 'Decoupled Next.js 16 App Router frontend (`app/dashboard`, `app/login`, `lib/store`) paired with a TypeScript Express backend (`backend/server.ts`, `controllers/`, `middleware/`, `models/`, `routes/`, `services/`).',
    frontendArchitecture: 'Next.js 16 + React 19 + Tailwind CSS v4 with Redux Toolkit + `redux-persist` state store and Axios API client configured via `URLS.tsx`.',
    backendArchitecture: 'TypeScript Express server (`backend/server.ts`) organizing `authRoutes`, `userRoutes`, and `companyRoutes` with controller/service separation and Mongoose 8 models.',
    architectureNodes: [
      { label: 'Admin Frontend', title: 'Next.js 16 + Tailwind v4', desc: 'Login & ERP dashboard routes using lucide-react icons and react-hot-toast alerts.' },
      { label: 'State Store', title: 'Redux Toolkit + Persist', desc: 'Centralized session and entity slices persisted cleanly across reloads.' },
      { label: 'Backend API', title: 'Express + CORS + JWT', desc: 'TypeScript API routes with origin allowlist, bcryptjs hashing, and role middleware.' },
      { label: 'Database', title: 'MongoDB + Mongoose 8', desc: 'Collections for companies, employees, and authenticated user accounts.' }
    ],
    dataArchitecture: 'MongoDB collections modeled via Mongoose 8 storing companies, employee records, and user credentials/roles.',
    apiStructure: 'RESTful `/api` routes (`authRoutes`, `userRoutes`, `companyRoutes`) consumed by Axios.',
    authWorkflow: 'Credentials verified with `bcryptjs`, issuing signed JWTs (`jsonwebtoken`) sent via `Authorization` headers and guarded by backend middleware.',
    securityEngineering: {
      implementedControls: [
        'Explicit CORS origin allowlist (`localhost:3000`, `localhost:5173`, `process.env.FRONTEND_URL`) with restricted methods (`GET, POST, PUT, DELETE, PATCH`), `Authorization`/`Content-Type` headers, and `credentials: true` in `backend/server.ts`.',
        'Password hashing via `bcryptjs` and stateless JWT verification (`jsonwebtoken`).',
        'Super Admin bootstrap utility (`createDefaultSuperAdmin`) and role-restricted company/user routes.'
      ],
      testedControls: [
        'Manual verification of authentication, CRUD workflows, and ESLint checks during development.'
      ],
      proposedImprovements: [
        'Replace static `adminauth.json` reference patterns with environment-only seed secrets and move JWTs into `HttpOnly` cookies.',
        'Add automated API integration tests for role-based authorization boundaries.'
      ]
    },
    security: 'Enforces `bcryptjs` password hashing, JWT authentication, and an explicit CORS origin allowlist in `backend/server.ts` alongside Super Admin role boundaries.',
    modules: [
      'Super Admin workflows and company administration',
      'Employee directory and records management',
      'Users CRUD with role-based access control',
      'JWT login and bcryptjs credential hashing',
      'Redux Toolkit + Redux Persist centralized store'
    ],
    challenges: [
      'Synchronizing persisted Redux state cleanly after company/employee mutations.',
      'Maintaining clean TypeScript types across separate frontend and `backend/` directories.'
    ],
    decisions: [
      'Used Redux Toolkit with `redux-persist` for predictable administrative dashboard state.',
      'Configured strict CORS origin callbacks in `backend/server.ts`.'
    ],
    testing: 'Verified CRUD endpoints, auth flows, and ESLint checks.',
    limitations: 'No automated test suite or live public Vercel deployment URL is currently published for the backend.',
    screenshots: ['assets/projects/brainstax.svg'],
    futureImprovements: [
      'Add Vitest/Supertest RBAC tests and per-action administrative audit logs.',
      'Deploy backend and frontend with environment-managed secrets.'
    ]
  },
  {
    id: 'medico-ai',
    legacyIds: ['medico'],
    title: 'Medico AI | Conversational Health Assistant',
    shortTitle: 'Medico AI',
    category: 'Artificial Intelligence / Full-Stack / Health Technology',
    filterGroup: 'ai',
    featured: true,
    priority: 4,
    status: 'Completed',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2025–2026',
    role: 'Full-Stack & AI Integration Developer',
    contribution: 'Built the Next.js App Router platform, Genkit AI reasoning flows, Jarvis-style voice interaction mode, PDF/DOCX report summarization, JWT cookie middleware, encrypted chat persistence, and emergency safety filter.',
    thumbnail: 'assets/medico-ai.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/medico-ai',
    liveUrl: 'https://chatbot-alpha-navy-13.vercel.app',
    techStack: ['Next.js 15', 'TypeScript', 'MongoDB', 'Mongoose', 'Genkit', 'Google GenAI', 'Zustand', 'Tailwind CSS', 'JWT', 'Redis'],
    executiveSummary: 'AI-powered conversational health information assistant (non-diagnostic) combining Genkit + Google GenAI, voice interaction, PDF/DOCX health report summaries, encrypted chat storage, and emergency red-flag safety routing.',
    summary: 'An AI-powered health information assistant (not a diagnostic tool) featuring conversational wellness guidance, voice mode, PDF/DOCX document summaries, encrypted chat storage, JWT cookie middleware, and emergency red-flag detection.',
    overview: 'Medico AI (HealthAI Chat) is a TypeScript Next.js 15 application integrating Genkit (`@genkit-ai/google-genai`), MongoDB/Mongoose, and Zustand to deliver structured wellness guidance while enforcing non-diagnostic disclaimers and emergency keyword escalation.',
    problem: 'General AI chatbots often lack medical safety guardrails, health document summarization, or encrypted storage for sensitive user wellness conversations.',
    goals: [
      'Provide accessible wellness guidance clearly framed as a health information assistant—never a clinically validated diagnostic tool.',
      'Support hands-free voice interaction and PDF/DOCX report summarization.',
      'Protect user privacy with encrypted chat storage and JWT cookie authentication.',
      'Detect emergency symptoms early via fast keyword + reasoning filters.'
    ],
    architecture: 'Next.js 15 App Router (`src/app/(app)`, `(auth)`, `admin`, `api/*`) backed by a modular `src/ai/` engine (`genkit.ts`, `medicalReasoningEngine.ts`, `symptomNormalizer.ts`, `vectorMedicalSearch.ts`, `doctorResponseFormatter.ts`, `voiceTextCleaner.ts`), Mongoose models, and optional Redis caching.',
    frontendArchitecture: 'Tailwind CSS + ShadCN/Radix UI components, Zustand client state, light/dark modes, Recharts analytics, and full-screen voice UI.',
    backendArchitecture: 'Next.js Route Handlers (`/api/admin`, `/api/auth`, `/api/chat`, `/api/health`, `/api/users`, `/api/analytics`) guarded by `src/middleware.ts` cookie verification.',
    architectureNodes: [
      { label: 'Frontend & Voice UI', title: 'Next.js 15 + ShadCN + Zustand', desc: 'Chat workspace, admin console, Recharts analytics, and voice mode.' },
      { label: 'AI & Safety Core', title: 'Genkit + healthSafety.ts', desc: 'Symptom normalizer, vector search, and RED_FLAG_KEYWORDS emergency escalation.' },
      { label: 'Document Processing', title: 'pdf-parse + mammoth', desc: 'Extracts text from uploaded PDF and DOCX files for structured summaries.' },
      { label: 'Auth & Privacy', title: 'JWT Middleware + Encryption', desc: 'refreshToken HttpOnly cookie validation and ENCRYPTION_PASSWORD chat storage.' }
    ],
    dataArchitecture: '15+ Mongoose models (`User`, `Conversation`, `Message`, `HealthProfile`, `Chat`, `DiseaseSearchLog`, `CityDiseaseAnalytics`, `PromptTemplate`, `SystemSettings`) plus medical dataset ingestion scripts.',
    apiStructure: 'RESTful route handlers separated into public auth, user endpoints (`/api/chat`, `/api/health`, `/api/users/me`), and admin endpoints (`/api/admin`).',
    authWorkflow: '`src/middleware.ts` validates the `refreshToken` cookie via `verifyRefreshToken`, redirecting unauthenticated users away from protected routes (`/chat`, `/profile`, `/report`, `/voice`, `/admin`) while API routes enforce database & role checks.',
    securityEngineering: {
      implementedControls: [
        'Stateless `src/middleware.ts` edge verification on `refreshToken` cookies separating `adminApiPaths` (`/api/admin`) from `userApiPaths` (`/api/chat`, `/api/health`).',
        'Encrypted chat storage configured via `ENCRYPTION_PASSWORD` and password hashing via `bcryptjs`.',
        'Multilingual emergency safety filter (`RED_FLAG_KEYWORDS` in `src/lib/healthSafety.ts`) detecting chest pain, suicidal intent, severe bleeding, stroke, and anaphylaxis to redirect users toward urgent care.'
      ],
      testedControls: [
        'TypeScript strict checking (`npm run typecheck`), Next.js lint, and live Vercel deployment (`chatbot-alpha-navy-13.vercel.app`).'
      ],
      proposedImprovements: [
        'Add automated regression tests for emergency safety triggers and strict magic-byte validation on PDF/DOCX uploads.',
        'Ensure role checks are re-verified inside every `/api/admin/*` handler alongside middleware checks.'
      ]
    },
    security: 'Enforces `src/middleware.ts` JWT cookie checks, `bcryptjs` hashing, `ENCRYPTION_PASSWORD` encrypted chat persistence, Zod validation, and `healthSafety.ts` emergency keyword guardrails.',
    modules: [
      'Genkit + Google GenAI conversational wellness engine',
      'Voice mode with `voiceTextCleaner.ts` speech normalization',
      'PDF/DOCX upload parsing (`pdf-parse`, `mammoth`) and AI summaries',
      'JWT role-based auth (`user`/`admin`), credits system, and Admin dashboard',
      'Encrypted chat storage and multilingual emergency safety layer'
    ],
    challenges: [
      'Balancing helpful wellness explanations with strict non-diagnostic safety boundaries.',
      'Stripping markdown syntax cleanly for natural text-to-speech voice playback.',
      'Parsing varied user-uploaded PDF/DOCX layouts reliably.'
    ],
    decisions: [
      'Isolated safety keywords, symptom normalization, and response formatting into dedicated `src/ai/` and `src/lib/healthSafety.ts` modules.',
      'Adopted Zustand for low-overhead streaming chat state.'
    ],
    testing: 'Verified `npm run typecheck`, `npm run lint`, and live deployment on Vercel (`chatbot-alpha-navy-13.vercel.app`).',
    limitations: 'Health information assistant only—not clinically validated or approved for medical diagnosis. Automated safety-prompt unit tests are a planned enhancement.',
    screenshots: ['assets/medico-ai.webp', 'assets/projects/medico-ai.svg'],
    futureImprovements: [
      'Add automated safety-filter unit tests and MIME/magic-byte file upload verification.'
    ]
  },
  {
    id: 'eventlo',
    legacyIds: ['eventos'],
    title: 'Eventlo | Event Management & Team Collaboration Platform',
    shortTitle: 'Eventlo',
    category: 'Event Technology / SaaS / Full-Stack',
    filterGroup: 'fullstack',
    featured: true,
    priority: 5,
    status: 'Completed',
    visibility: 'Private Repository',
    visualType: 'Project Screenshot',
    year: '2025–2026',
    role: 'Full-Stack Developer',
    contribution: 'Developed organization-scoped event and task management workflows backed by PostgreSQL & Prisma, authentication middleware, subscription limit enforcement, and Socket.IO real-time updates.',
    thumbnail: 'assets/event-lo.webp',
    githubUrl: null,
    repoNote: 'Private Repository (Eventlo — architecture verified per project records: PostgreSQL + Prisma + Socket.IO)',
    liveUrl: null,
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Socket.IO'],
    executiveSummary: 'Full-stack event management platform powered by PostgreSQL, Prisma ORM, and Socket.IO with organization-level role checks, authentication middleware, subscription limit enforcement, and collaborative task tracking.',
    summary: 'An event management system built on PostgreSQL and Prisma featuring organization-level RBAC checks, authentication middleware, subscription quota limits, event & task management, and Socket.IO real-time collaboration.',
    overview: 'Eventlo is a multi-organization event operations platform engineered to coordinate events, tasks, team permissions, and live updates. Its authoritative data store is **PostgreSQL managed through Prisma ORM** (not MongoDB), paired with Express/Node APIs and Socket.IO real-time channels.',
    problem: 'Event teams working across multiple organizations need real-time task synchronization, strict organization-level role boundaries, and plan-aware resource limits.',
    goals: [
      'Model organizations, memberships, events, tasks, and subscription plans cleanly in PostgreSQL using Prisma.',
      'Enforce authentication middleware and organization-level role checks on every event and task mutation.',
      'Enforce subscription limits (e.g., active event/member quotas) server-side before resource creation.',
      'Broadcast live event and task state updates via Socket.IO.'
    ],
    architecture: 'Client application communicating over REST APIs and authenticated Socket.IO channels to an Express/Node backend backed by PostgreSQL and Prisma ORM.',
    frontendArchitecture: 'Component-based TypeScript/React interface with organization-scoped views for events, task boards, team roles, and real-time notifications.',
    backendArchitecture: 'Express middleware chain handling JWT/session verification, organization-level role authorization, subscription quota enforcement, and Socket.IO room broadcasting.',
    architectureNodes: [
      { label: 'Client & Real-Time', title: 'React + Socket.IO Client', desc: 'Live task and event updates synchronized across organization rooms.' },
      { label: 'Auth & Org Guard', title: 'Auth Middleware + Org RBAC', desc: 'Verifies user identity, organization membership role, and subscription limits.' },
      { label: 'Domain Services', title: 'Event & Task Controllers', desc: 'Handles event lifecycle, task assignment, and quota validation.' },
      { label: 'Database Layer', title: 'PostgreSQL + Prisma ORM', desc: 'Relational schema enforcing foreign keys across Organizations, Events, Tasks, and Plans.' }
    ],
    dataArchitecture: 'Relational **PostgreSQL** database managed with **Prisma ORM**, enforcing referential integrity across organizations, users/memberships, subscription tiers, events, and tasks.',
    apiStructure: 'RESTful event, task, organization, and subscription routes supplemented by Socket.IO event rooms.',
    authWorkflow: 'Authentication middleware validates user session/token, resolves organization membership, and confirms role permissions before controller execution.',
    securityEngineering: {
      implementedControls: [
        'Authentication middleware gating protected API routes and Socket.IO connections.',
        'Organization-level role checks ensuring users can only view or mutate events and tasks within authorized organizations.',
        'Server-side subscription limit enforcement preventing plan quota bypass via direct API requests.'
      ],
      testedControls: [
        'Verified relational schema constraints, role checks, and real-time event flows during project delivery.'
      ],
      proposedImprovements: [
        'Publish sanitized integration tests covering cross-organization authorization boundaries and Socket.IO room authorization.'
      ]
    },
    security: 'Enforces authentication middleware, organization-level RBAC checks, relational PostgreSQL foreign-key integrity via Prisma, and server-side subscription limit guards.',
    modules: [
      'PostgreSQL + Prisma relational data model',
      'Authentication middleware & organization-level role checks',
      'Server-side subscription quota & limit enforcement',
      'Event management & collaborative task workflows',
      'Socket.IO real-time status & room synchronization'
    ],
    challenges: [
      'Keeping Socket.IO real-time room broadcasts scoped strictly to authorized organization members.',
      'Enforcing subscription quota checks atomically alongside event creation.'
    ],
    decisions: [
      'Selected PostgreSQL and Prisma for relational integrity across organizations, events, tasks, and subscription plans.',
      'Centralized auth and organization role validation in reusable Express middleware.'
    ],
    testing: 'Verified event CRUD, task flows, and quota guards during private project development.',
    limitations: 'Private repository—source files are not publicly exposed on GitHub.',
    screenshots: ['assets/event-lo.webp', 'assets/projects/eventlo.svg'],
    futureImprovements: [
      'Add automated CI integration tests for Socket.IO room authorization and quota edge cases.'
    ]
  },
  {
    id: 'netshield-x',
    legacyIds: ['netsheild-x', 'netshield'],
    title: 'NETSHIELD X | Advanced Network Privacy & VPN Security Laboratory',
    shortTitle: 'NETSHIELD X',
    category: 'Cybersecurity / Network Security / VPN Engineering / Python Desktop Application',
    filterGroup: 'cybersecurity',
    subCategories: ['cybersecurity', 'network-security', 'python'],
    featured: true,
    priority: 6,
    status: 'In Progress',
    statusLabel: 'Active Development / Research Project',
    visibility: 'Private Repository',
    visualType: 'Application Screenshot',
    year: '2026',
    role: 'Cybersecurity Project Developer / Python & Network Security Engineer',
    contribution: 'Architected the modular Python/PySide6 desktop laboratory covering WireGuard multi-peer configuration & X25519 keygen, OpenVPN/WireGuard tunnel wrappers, proxy pool state management & rotation, traffic/DNS/IPv6/WebRTC/TLS privacy diagnostics, SQLAlchemy persistence, and 58 passing unit tests.',
    thumbnail: 'assets/netshield-x.webp',
    githubUrl: null,
    privateRepoDisplay: 'github.com/gunjansinghpawar/Netsheild-X (Private)',
    repoNote: 'Private Repository (gunjansinghpawar/Netsheild-X — verified locally; source private to unauthenticated visitors)',
    liveUrl: null,
    techStack: [
      'Python 3.12+', 'PySide6 / Qt6', 'WireGuard', 'OpenVPN', 'Curve25519 (X25519)',
      'cryptography', 'httpx[socks]', 'aiohttp', 'python-socks', 'SQLAlchemy 2.0',
      'SQLite', 'Pydantic v2', 'PyQtGraph', 'psutil', 'GeoIP2', 'dnspython', 'qrcode', 'Pytest'
    ],
    groupedTechStack: [
      { group: '1. Programming & Desktop UI', items: ['Python 3.12+ (tested on 3.14.7)', 'PySide6 (>=6.6.0)', 'PySide6-Addons (QtWebEngine)', 'PyQtGraph (>=0.13.3)', 'NumPy', 'qasync'] },
      { group: '2. Networking & VPN', items: ['WireGuard (.conf & wg/wg-quick CLI wrapper)', 'OpenVPN (.ovpn runner)', 'httpx[socks] (>=0.27.0)', 'aiohttp + aiohttp-socks', 'python-socks[asyncio]', 'requests'] },
      { group: '3. Cryptography & Enrollment', items: ['cryptography (>=42.0.0)', 'Curve25519 / X25519 Montgomery keypairs', '256-bit random PSK (os.urandom)', 'Python ssl certificate inspection', 'qrcode (>=8.0.0)'] },
      { group: '4. Monitoring & Diagnostics', items: ['psutil (>=5.9.0)', 'netifaces2 (>=0.0.21)', 'dnspython (>=2.5.0)', 'geoip2 + maxminddb'] },
      { group: '5. Persistence & Configuration', items: ['SQLAlchemy 2.0 ORM (>=2.0.25)', 'SQLite + aiosqlite', 'Pydantic v2 + pydantic-settings'] },
      { group: '6. Testing & Tooling', items: ['pytest (>=7.4.0)', 'pytest-asyncio', 'pytest-qt', 'pytest-cov', 'pyinstaller'] }
    ],
    executiveSummary: 'Experimental Python and PySide6 desktop network security and privacy laboratory combining WireGuard/OpenVPN configuration tooling, pure-Python X25519 keypair generation, multi-mode proxy rotation, bandwidth/route monitoring, SQLite session tracking, and self-bounded DNS/IPv6/WebRTC/TLS privacy diagnostics.',
    summary: 'NETSHIELD X is a Python-based desktop cybersecurity laboratory combining WireGuard and OpenVPN tooling, multi-peer VPN configuration, proxy management, traffic monitoring, and network privacy diagnostics through a PySide6 interface.',
    overview: 'NETSHIELD X is an experimental network security and privacy platform developed to explore VPN protocols, encrypted network communication, proxy routing, and defensive network diagnostics. The application combines a modular Python architecture with a desktop control interface for managing VPN configurations, monitoring connection state, analyzing network behavior, and examining potential DNS, IPv6, and WebRTC exposure. The project also includes WireGuard configuration generation, peer management, local SQLite persistence via SQLAlchemy, and 58 passing automated unit tests for core networking, crypto, proxy, and database utilities.',
    problem: 'Learners and network security researchers exploring VPN protocols, proxy chaining, and leak mechanics often bounce between fragmented CLI tools without a unified architecture linking key management, connection state, proxy health scoring, and transparent leak diagnostics.',
    goals: [
      'Model single-client and multi-peer WireGuard topologies with pure-Python X25519 keypair generation and Safe-by-default private key masking.',
      'Orchestrate VPN and HTTP/SOCKS4/SOCKS5 proxy state cleanly via ConnectionManager, ConnectionStateMachine, and GlobalEventBus (PySide6 Signals).',
      'Provide transparent, educational DNS, IPv6, WebRTC, and TLS diagnostics that explicitly declare verification scope and limitations rather than claiming guaranteed anonymity.',
      'Maintain reproducible local state with Pydantic v2 configuration schemas, SQLAlchemy 2.0 SQLite repositories, and unit-tested core logic.'
    ],
    architecture: 'Modular multi-package Python desktop architecture separating PySide6 UI views (`ui/*`), Qt signal event bus (`core/event_bus.py`), central connection orchestrator (`core/connection_manager.py`, `core/session_manager.py`), VPN protocol engines (`vpn/*`), proxy mesh (`core/proxy_*`), passive diagnostics (`security/*`), and SQLAlchemy/SQLite persistence (`database/*`).',
    frontendArchitecture: 'PySide6 dark-themed SOC desktop interface (`ui/main_window.py`, `ui/styles.py`) organized into 10 views (`Dashboard`, `Browser`, `Proxy Pool`, `VPN`, `IP Monitor`, `Network`, `Analytics`, `Protocol Lab`, `Logs`, `Settings`) with PyQtGraph charts and an isolated QtWebEngine browser.',
    backendArchitecture: 'SessionManager & ConnectionManager coordinate `ProxyPool`, `ProxyRotator`, `TunnelManager` (`WireGuardManager`, `OpenVPNManager`, `WireGuardServerManager`), `bandwidth_monitor`, `latency_engine`, `ip_detector`, and `dns_monitor`, emitting state updates over `GlobalEventBus`.',
    architectureNodes: [
      { label: 'Layer 1 • Desktop UI', title: 'PySide6 / QtWebEngine / PyQtGraph', desc: 'ui/main_window.py, dashboard.py, vpn_manager.py, proxy_manager.py, network_monitor.py, protocol_lab.py, analytics.py, logs.py.' },
      { label: 'Layer 2 • Event & State', title: 'Config & GlobalEventBus + ConnectionManager', desc: 'app/config.py (Pydantic v2), core/event_bus.py (PySide6 Signals), core/connection_state.py, and application-level kill switch.' },
      { label: 'Layer 3 • Engines', title: 'VPN Engine / Proxy Mesh / Net Monitor', desc: 'vpn/wireguard.py, wireguard_generator.py, openvpn.py, tunnel_manager.py, core/proxy_pool.py, core/proxy_rotator.py, bandwidth/latency.' },
      { label: 'Layer 4 • Diagnostics & DB', title: 'Privacy Checks + SQLAlchemy SQLite', desc: 'security/dns_leak_test.py, ipv6_leak_test.py, webrtc_check.py, tls_info.py, privacy_score.py, database/models.py.' }
    ],
    architectureFlows: [
      {
        title: 'Main Desktop Architecture Flow',
        steps: [
          'Desktop UI (PySide6)',
          'Application Configuration / GlobalEventBus (Signals)',
          'Connection Manager (State Machine + App Kill Switch)',
          'VPN Engine / Proxy Engine / Network Monitor',
          'Security Diagnostics (DNS / IPv6 / WebRTC / TLS) & Educational Privacy Score',
          'SQLAlchemy + SQLite Database & Pydantic Local Configuration'
        ]
      },
      {
        title: 'WireGuard Multi-Peer Topology Model',
        steps: [
          'Server Node ([Interface] ListenPort 51820, X25519 PrivateKey masked)',
          'Peer 1 -> Client Subnet AllowedIPs (e.g., 10.192.122.2/32)',
          'Peer 2 -> Branch Subnet AllowedIPs (e.g., 10.192.122.3/32)',
          'Mobile / Laptop Peer -> QR Code Enrollment (qrcode + AllowedIPs 0.0.0.0/0)',
          'OS Kernel WireGuard / wg-quick Runtime (when installed with privileges)'
        ]
      },
      {
        title: 'VPN Connection Lifecycle',
        steps: [
          'Disconnected -> Parse & Validate .conf / .ovpn (utils/validators.py)',
          'Configuring -> Check Platform Binary & Admin Privileges',
          'Connecting -> TunnelManager invokes WireGuardManager / OpenVPNManager',
          'Connected -> check_vpn_health() scores handshake age & Rx/Tx bytes',
          'Disconnecting -> Tunnel teardown; if Kill Switch armed, disconnect_proxy() pauses app routing'
        ]
      },
      {
        title: 'Proxy Routing & Health Workflow',
        steps: [
          'Import & Parse (HTTP / HTTPS / SOCKS4 / SOCKS5 via parse_proxy_line)',
          'Connectivity & Latency Probe (test_proxy_sync + 6-factor quality score)',
          'ProxyPool State Machine (ACTIVE -> BACKUP -> COOLDOWN -> FAILED)',
          'ProxyRotator Policy (Manual / Time / Failure / Latency / Health-Based)',
          'Inject active proxy_url into ConnectionManager & isolated QtWebEngine context'
        ]
      },
      {
        title: 'Privacy Diagnostics Pipeline',
        steps: [
          'DNS Resolver Check (dns_leak_test.py: configured vs observed resolver)',
          'IPv6 Dual-Stack Probe (ipv6_leak_test.py: adapter scan + UDP AF_INET6 check)',
          'WebRTC Browser Inspection (webrtc_check.py: passive RTCPeerConnection ICE check)',
          'TLS Certificate Inspection (tls_info.py: Python ssl cert metadata & expiry)',
          'Educational PrivacyScore Aggregation (explicit non-anonymity disclaimer attached)'
        ]
      }
    ],
    technicalFeatureCards: [
      {
        title: 'WireGuard Engineering',
        modules: 'vpn/wireguard.py, wireguard_generator.py, wireguard_server.py, auto_config.py, wireguard_lab.py',
        highlights: [
          'Multi-peer config parser supporting [Interface] & arbitrary [Peer] entries (WireGuardConfig, WireGuardPeer).',
          'Pure-Python X25519 keypair generation via cryptography.hazmat.primitives.asymmetric.x25519 + 256-bit PSKs.',
          'AllowedIPs full/split-tunnel routing modeling, paired server/client config export, private key masking, and ASCII/graphic QR enrollment.'
        ]
      },
      {
        title: 'VPN Management & Health',
        modules: 'vpn/tunnel_manager.py, vpn/vpn_health.py, vpn/openvpn.py',
        highlights: [
          'Unified TunnelManager abstraction dispatching WireGuard (.conf) and OpenVPN (.ovpn) profiles.',
          'Handshake freshness & Rx/Tx byte transfer health scoring via check_vpn_health() with handshake-age penalties (>180s / >300s).',
          'Explicit binary discovery & privilege checks (find_wireguard, find_openvpn, is_admin) reporting clear constraints when binaries are absent.'
        ]
      },
      {
        title: 'Proxy Mesh & Rotation',
        modules: 'core/proxy_engine.py, proxy_pool.py, proxy_rotator.py, proxy_validator.py, proxy_route_manager.py',
        highlights: [
          'Builds and probes HTTP, HTTPS, SOCKS4, and SOCKS5 proxy URLs including credential formatting.',
          '6-factor transparent quality scoring (Latency, Success Rate, HTTPS support, Failures, Checks, Response Time).',
          'ProxyPool lifecycle states (ACTIVE, BACKUP, COOLDOWN, FAILED) paired with 5 ProxyRotator policies (Manual, Time, Failure, Latency, Health).'
        ]
      },
      {
        title: 'Network & Traffic Monitoring',
        modules: 'core/bandwidth_monitor.py, latency_engine.py, ip_detector.py, route_monitor.py, dns_monitor.py',
        highlights: [
          'Approximate throughput speed testing (labeled is_approximate=True, capped test payloads) and multi-sample RTT latency measurement.',
          'Public IP & GeoIP change detection and session duration tracking with demo provider support for offline testing.',
          'DNS configuration inspection and OS network interface enumeration via psutil and netifaces2.'
        ]
      },
      {
        title: 'Privacy Diagnostics (Self-Bounded)',
        modules: 'security/dns_leak_test.py, ipv6_leak_test.py, webrtc_check.py, tls_info.py, privacy_score.py',
        highlights: [
          'DNS & IPv6 leak checks flag obvious ISP resolver leakage or unrouted AF_INET6 reachability when VPN is marked active.',
          'In-app WebRTC ICE inspection page (no browser internals modified) and Python ssl TLS metadata/expiry checker (no HTTPS MITM).',
          'Educational PrivacyScore explicitly states it does not guarantee anonymity or complete privacy.'
        ]
      },
      {
        title: 'PySide6 Desktop Workspace',
        modules: 'ui/dashboard.py, vpn_manager.py, proxy_manager.py, network_monitor.py, protocol_lab.py, analytics.py, logs.py',
        highlights: [
          '10-tab PySide6 main window driven by QTimer telemetry updates and GlobalEventBus Qt Signals.',
          'Live PyQtGraph telemetry views, isolated QtWebEngine browser session, and protocol learning lab.',
          'Masks WireGuard PrivateKey/PresharedKey substrings by default in UI views.'
        ]
      }
    ],
    cryptographyOverview: 'Asymmetric identities use Curve25519 (X25519) via Python `cryptography` (`x25519.X25519PrivateKey.generate()`) serialized to raw 32-byte Base64 (44-char keys), paired with optional 256-bit Pre-Shared Keys from `os.urandom(32)`. TLS inspection uses Python `ssl.create_default_context()` strictly read-only for peer certificate metadata. WireGuard packet encryption (ChaCha20-Poly1305) is handled by the OS WireGuard runtime when activated, not re-implemented in userspace Python.',
    desktopGuiArchitecture: '`app/main.py` initializes `AppConfig` (Pydantic v2), file logging, and `DatabaseManager` (SQLite), then constructs `ui/main_window.py` (`MainWindow`). `SessionManager` owns engines and wires state changes to widgets through `GlobalEventBus` (`PySide6.QtCore.Signal`) and `ConnectionManager` so UI tables, charts, and status pills react without tight coupling.',
    platformLimitations: 'Full kernel-level VPN packet tunneling requires external WireGuard (`wg` / `wg-quick` / WireGuard for Windows) or OpenVPN binaries plus OS Administrator/root privileges. Without those binaries, NETSHIELD X still generates, parses, validates, masks keys, renders QR codes, and runs local diagnostics safely. The built-in `UserspaceUDPServer` binds UDP port `51820` to observe incoming packet metadata rather than acting as a full OS TUN/TAP router. Privacy diagnostics detect common observable leaks but explicitly disclaim guaranteeing anonymity.',
    safeCodeExcerpt: `# Verified sanitized excerpt from vpn/wireguard_generator.py\nfrom cryptography.hazmat.primitives.asymmetric import x25519\nfrom cryptography.hazmat.primitives import serialization\nimport base64, os\n\ndef generate_keypair() -> WireGuardKeypair:\n    priv = x25519.X25519PrivateKey.generate()\n    priv_b64 = base64.b64encode(priv.private_bytes(\n        encoding=serialization.Encoding.Raw,\n        format=serialization.PrivateFormat.Raw,\n        encryption_algorithm=serialization.NoEncryption()\n    )).decode("ascii")\n    pub_b64 = base64.b64encode(priv.public_key().public_bytes(\n        encoding=serialization.Encoding.Raw,\n        format=serialization.PublicFormat.Raw\n    )).decode("ascii")\n    return WireGuardKeypair(private_key=priv_b64, public_key=pub_b64)\n\n# Masking pattern enforced in UI & WireGuardConfig:\n# key[:4] + "..." + key[-4:]`,
    dataArchitecture: 'SQLAlchemy 2.0 ORM over SQLite (`database/models.py`, `database/database.py`, `database/repositories.py`) defining 6 primary relational tables (`proxy_servers`, `proxy_checks`, `connection_sessions`, `ip_changes`, `vpn_profiles`, `browser_history`) plus Pydantic v2 settings persistence under OS user app data (`%APPDATA%/NetShieldX` on Windows, `~/.local/share/NetShieldX` on Linux).',
    apiStructure: 'In-process typed Python APIs: `SessionManager` orchestrates `ConnectionManager`, `TunnelManager`, `ProxyPool`, `ProxyRotator`, `DatabaseManager`, and `GlobalEventBus` PySide6 Signals; standalone CLI module `python -m vpn.auto_config` generates matched WireGuard topologies.',
    authWorkflow: 'Supports optional HTTP/SOCKS proxy credential storage (flagged `SecurityConfig.encrypt_credentials = True`, `log_sensitive_data = False`) and masks WireGuard `PrivateKey` / `PresharedKey` values by default in configuration views (`key[:4] + "..." + key[-4:]`). Local single-user desktop security model without external telemetry servers.',
    securityEngineering: {
      implementedControls: [
        'Strict input & config validation in `utils/validators.py` (`validate_ipv4`, `validate_port`, `validate_domain`, `validate_wireguard_config`) rejecting malformed endpoints or missing `[Interface]`/`[Peer]` sections.',
        'Default private-key and PSK masking (`private_key_masked`, `preshared_key_masked`) across config objects and UI previews.',
        'Application-level Kill Switch inside `ConnectionManager.set_vpn_active(False)` automatically pausing proxy routing when a VPN disconnects while armed.',
        'Zero-telemetry local SQLite persistence (`log_sensitive_data: bool = False`) and transparent disclaimers built directly into `PrivacyScore`, `DNSLeakReport`, `SpeedTestResult`, and `webrtc_check.py`.'
      ],
      testedControls: [
        'Executed `python -m pytest -v` directly against the local repository (`Python 3.14.7`, `PySide6 6.11.2`, `pytest-9.2.0`): **58 collected, 58 passed in 1.53s** across 8 test classes.',
        'Verified unit suites cover validators, proxy URL building & 6-factor scoring, `ProxyPool` failure/recovery state machine, `ProxyRotator`, `IPDetector` demo provider, `PrivacyScore` disclaimers/weights, SQLite CRUD, WireGuard multi-peer parsing/X25519 keygen/auto-creator/server manager, and `ConnectionManager` kill switch.'
      ],
      proposedImprovements: [
        'Replace `verify=False` inside `test_proxy_sync()` (`core/proxy_engine.py`) with an explicit user-selectable TLS verification toggle.',
        'Modernize deprecated `datetime.utcnow()` in `security/tls_info.py` to timezone-aware `datetime.now(timezone.utc)` matching `core/connection_manager.py`.',
        'Add OS-level mocked integration tests for `wg-quick`/`openvpn` subprocess boundaries and headless `pytest-qt` widget interaction tests.'
      ]
    },
    security: 'Combines pure-Python X25519 keypair generation, private-key masking, strict config/proxy validation, an application-level Kill Switch in `ConnectionManager`, and self-bounded DNS/IPv6/WebRTC/TLS privacy diagnostics.',
    modules: [
      'Multi-peer WireGuard parser, pure-Python X25519 generator & QR enrollment (`vpn/`)',
      'Unified WireGuard / OpenVPN tunnel & health manager (`vpn/tunnel_manager.py`, `vpn_health.py`)',
      'Multi-protocol proxy pool state machine & 5-mode rotator (`core/proxy_*`)',
      'Bandwidth, RTT latency, IP/GeoIP, route & DNS monitors (`core/*_monitor.py`)',
      'DNS, IPv6, WebRTC & TLS diagnostics + educational `PrivacyScore` (`security/*`)',
      'PySide6 10-view SOC UI + SQLAlchemy 2.0 SQLite persistence (`ui/*`, `database/*`)'
    ],
    challenges: [
      'Cross-platform OS networking differences across Windows (`New-NetNat`, WireGuard GUI) and Linux (`wg-quick`, `sysctl`/`iptables`) resolved by abstracting utilities in `utils/platform.py` and clearly reporting missing system runtimes.',
      'Preventing accidental key exposure during WireGuard multi-peer debugging—solved via `private_key_masked` properties masking secret scalars in UI outputs.',
      'Keeping PySide6 UI tables, charts, and QtWebEngine browser proxy context synchronized during async proxy failures—solved using `ConnectionStateMachine`, `ConnectionManager`, and `GlobalEventBus` Signals.',
      'Testing OS-dependent networking components safely—isolated unit tests mock/target offline demo providers (`TestIPDetector.test_demo_provider`) and local SQLite without hitting external VPN tunnels.'
    ],
    decisions: [
      'Used Python `cryptography` X25519 instead of spawning `wg genkey` subprocesses so key generation works across platforms without requiring native CLI installation.',
      'Kept privacy scorecards educational and attached explicit non-anonymity disclaimers directly inside `PrivacyScore`, `DNSLeakReport`, and `WEBRTC_CHECK_HTML`.',
      'Chose SQLAlchemy 2.0 + Pydantic v2 for strongly typed local configuration and structured event/session persistence.'
    ],
    testing: 'Locally executed `python -m pytest -v`: **58 passed in 1.53s** (`TestValidators`: 14, `TestProxyEngine`: 6, `TestProxyPool`: 7, `TestProxyRotator`: 3, `TestIPDetector`: 3, `TestPrivacyScore`: 4, `TestDatabase`: 6, `TestWireGuard`: 10, `TestLatency`: 1, `TestConnectionManager`: 4). Note: README badge states 57 tests; actual repository currently holds 58 unit tests. Live OS WireGuard/OpenVPN kernel tunnel activation and live external DNS/WebRTC probes require external binaries/network and are outside automated unit coverage.',
    testEvidenceBreakdown: {
      command: 'python -m pytest -v',
      collected: 58,
      passed: 58,
      failed: 0,
      skipped: 0,
      duration: '1.53s (Python 3.14.7, PySide6 6.11.2, pytest-9.2.0)',
      testedModules: [
        'utils/validators.py (14 tests)',
        'core/proxy_engine.py (6 tests)',
        'core/proxy_pool.py (7 tests)',
        'core/proxy_rotator.py (3 tests)',
        'core/ip_detector.py (3 tests via demo provider)',
        'security/privacy_score.py (4 tests)',
        'database/ (6 SQLite CRUD & event logging tests)',
        'vpn/wireguard*.py (10 parsing, keygen, topology & server tests)',
        'core/latency_engine.py (1 dataclass test)',
        'core/connection_manager.py (4 state & kill switch tests)'
      ],
      gaps: [
        'Live WireGuard/OpenVPN kernel tunnel handshakes depend on external OS binaries and admin privileges (not exercised in unit suite).',
        'Qt GUI widget interactions (`ui/*`) and live network STUN/DNS/IPv6 sockets remain manual/exploratory checks rather than `pytest-qt` CI assertions.'
      ]
    },
    limitations: 'Active Development / Research Project in a Private GitHub repository; live kernel VPN tunnels require external WireGuard/OpenVPN runtimes with elevated OS privileges, and proxy probe testing currently defaults to `verify=False`.',
    screenshots: ['assets/netshield-x.webp', 'assets/projects/netshield-x.svg'],
    interactiveDemos: true,
    futureImprovements: [
      'Implement full `pytest-qt` headless UI tests across `ui/vpn_manager.py` and `ui/network_monitor.py`.',
      'Make TLS verification configurable in `core/proxy_engine.py` and update `security/tls_info.py` to timezone-aware UTC timestamps.',
      'Add packet-capture export integration (PCAP/JSON summary) for correlating diagnostic sessions with SOC triage labs.'
    ]
  },
  {
    id: 'hommies',
    legacyIds: [],
    title: 'Hommies | Property-Oriented Full-Stack Platform',
    shortTitle: 'Hommies',
    category: 'Real Estate / Full-Stack Web Application',
    filterGroup: 'fullstack',
    featured: false,
    priority: 6,
    status: 'Completed',
    visibility: 'Private Repository',
    visualType: 'Project Screenshot',
    year: '2025',
    role: 'Full-Stack Developer',
    contribution: 'Developed decoupled property listing UI and backend REST APIs for property discovery and management.',
    thumbnail: 'assets/hommies.webp',
    githubUrl: null,
    repoNote: 'Private Repositories (Hommies-Frontend & Hommies-Backend)',
    liveUrl: null,
    techStack: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    executiveSummary: 'Property-oriented full-stack web application split into dedicated frontend and backend repositories for real estate listings and property management workflows.',
    summary: 'A property-oriented full-stack application split into dedicated frontend and backend repositories for real estate listings and management workflows.',
    overview: 'Hommies was engineered with decoupled frontend and backend repositories to support property browsing, structured listing management, and full-stack API communication.',
    problem: 'Property discovery platforms need clean separation between client browsing performance and backend listing/media workflows.',
    goals: ['Separate frontend presentation and backend REST APIs cleanly across two repositories.', 'Deliver responsive property browsing and listing workflows.'],
    architecture: 'Decoupled client-server architecture (`Hommies-Frontend` + `Hommies-Backend`) communicating over RESTful endpoints.',
    frontendArchitecture: 'Component-driven React/Next.js frontend with responsive listing cards and filter views.',
    backendArchitecture: 'Node.js + Express REST API managing property records and user interactions.',
    dataArchitecture: 'Document-oriented property and user records managed via backend APIs.',
    apiStructure: 'REST endpoints separating public property discovery from authenticated management routes.',
    authWorkflow: 'Token-based authentication protecting listing creation and management endpoints.',
    securityEngineering: {
      implementedControls: ['Decoupled API routing with authentication checks on management actions.'],
      testedControls: ['Functional integration checks during project development.'],
      proposedImprovements: ['Publish sanitized API validation and security header documentation if open-sourced.']
    },
    security: 'Source repositories remain private; no unverified security claims are fabricated.',
    modules: ['Property listing and discovery views', 'REST API backend services', 'Responsive multi-device layout'],
    challenges: ['Coordinating API contracts cleanly across decoupled frontend and backend repositories.'],
    decisions: ['Separated frontend and backend codebases for independent deployment.'],
    testing: 'Verified end-to-end API integration during development; repositories remain private.',
    limitations: 'Private repositories limit public code-level auditability.',
    screenshots: ['assets/hommies.webp', 'assets/projects/hommies.svg'],
    futureImprovements: ['Prepare sanitized architecture notes when authorized.']
  },
  {
    id: 'dj-tours',
    legacyIds: ['travel'],
    title: 'DJ Tours & Travels | Travel Booking Platform',
    shortTitle: 'DJ Tours & Travels',
    category: 'Travel & Hospitality / MERN Stack',
    filterGroup: 'fullstack',
    featured: false,
    priority: 7,
    status: 'Completed',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2025',
    role: 'Full-Stack Developer',
    contribution: 'Built React + Vite Redux frontend and hardened Express/MongoDB backend with Passport OAuth, Helmet, rate limiting, express-validator, and Winston logging.',
    thumbnail: 'assets/djtoursandtravels.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/frontend-djtoursandtravels',
    secondaryGithubUrl: 'https://github.com/gunjansinghpawar/backend-djtoursandtravels',
    liveUrl: 'https://frontend-djtoursandtravels.vercel.app',
    techStack: ['React 18', 'Vite', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Passport OAuth', 'Helmet', 'JWT', 'Winston'],
    executiveSummary: 'Production-deployed MERN travel booking platform with decoupled React/Vite frontend and hardened Express API featuring Passport OAuth, JWT, Helmet, rate limiting, and Winston logging.',
    summary: 'A full-stack travel booking and tour management platform with React/Vite frontend and hardened Express/MongoDB backend featuring Passport OAuth, JWT auth, Helmet, rate limiting, and Winston logging.',
    overview: 'DJ Tours & Travels is a production-deployed MERN application split into `frontend-djtoursandtravels` and `backend-djtoursandtravels` supporting tour browsing, travel blogs, OAuth/credential authentication, and contact inquiries.',
    problem: 'Travel agencies need a unified storefront to showcase tour packages, publish travel content, and collect inquiries securely.',
    goals: ['Build a responsive React + Vite frontend backed by Redux Toolkit and Formik/Yup.', 'Harden the Express API with Helmet, CORS, rate limiting, input validation, and Winston logs.'],
    architecture: 'React 18 + Vite SPA (`frontend-djtoursandtravels`) communicating with an Express + MongoDB REST API (`backend-djtoursandtravels`) organized into `routes/`, `controllers/`, `models/`, and `middleware/`.',
    frontendArchitecture: 'React 18 + Vite + Redux Toolkit + Formik/Yup + React Router v6.',
    backendArchitecture: 'Express 4.19 server (`server.js`) with `tripRoutes.js`, `blogRoutes.js`, `userRoutes.js`, `contactInfoRoutes.js`, Multer uploads, and Nodemailer.',
    dataArchitecture: 'MongoDB collections modeled with Mongoose 8.6 for Users, Trips, Blogs, and Contact Info.',
    apiStructure: 'Modular route files (`tripRoutes`, `blogRoutes`, `userRoutes`, `contactInfoRoutes`).',
    authWorkflow: 'Supports Passport Google OAuth 2.0, Facebook OAuth, and JWT (`passport-jwt` + `jsonwebtoken`) with bcrypt password hashing.',
    securityEngineering: {
      implementedControls: [
        '`helmet` HTTP security headers, `express-rate-limit` brute-force protection, and `express-validator` input validation.',
        'Structured security & error logging via `winston` and `morgan`.',
        'Password hashing via `bcrypt`/`bcryptjs` and Passport/JWT auth.'
      ],
      testedControls: ['Live Vercel frontend & backend deployments verified (`frontend-djtoursandtravels.vercel.app`).'],
      proposedImprovements: ['Consolidate duplicate `bcrypt`/`bcryptjs` dependencies and add automated Supertest API security tests.']
    },
    security: 'Includes `helmet`, `express-rate-limit`, `express-validator`, `bcrypt`, `jsonwebtoken`, `passport-jwt`, and `winston` logging.',
    modules: ['Tour browsing & management (`tripRoutes.js`)', 'Travel blog (`blogRoutes.js`)', 'JWT & Passport OAuth (`userRoutes.js`)', 'Contact workflow (`contactInfoRoutes.js`)', 'Helmet, rate limiting & Winston logging'],
    challenges: ['Handling cross-origin cookies and OAuth redirects across separate Vercel frontend/backend deployments.'],
    decisions: ['Added Winston structured logging and express-rate-limit early in the middleware pipeline.'],
    testing: 'Live frontend and backend deployed on Vercel; route handlers and form validation verified.',
    limitations: 'Legacy jQuery UI plugins in frontend dependencies could be refactored to pure React.',
    screenshots: ['assets/djtoursandtravels.webp', 'assets/djtoursandtravel.webp'],
    futureImprovements: ['Add Jest/Supertest API integration tests and remove legacy jQuery dependencies.']
  },
  {
    id: 'anc-events',
    legacyIds: [],
    title: 'ANC Events | Luxury Destination Weddings & Bespoke Events',
    shortTitle: 'ANC Events',
    category: 'Editorial Web / Next.js / Technical SEO',
    filterGroup: 'frontend',
    featured: false,
    priority: 8,
    status: 'Completed',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2026',
    role: 'Frontend & SEO Engineer',
    contribution: 'Engineered Next.js 16 editorial architecture, Framer Motion interactions, dynamic portfolio/destination/service routes, and JSON-LD structured SEO.',
    thumbnail: 'assets/anc-events.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/anc-events',
    liveUrl: 'https://anc-events.vercel.app',
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'JSON-LD SEO'],
    executiveSummary: 'Editorial-grade luxury destination wedding and bespoke events website for Bodakdev, Ahmedabad using Next.js 16, Framer Motion, and rich JSON-LD structured SEO.',
    summary: 'An editorial-grade luxury destination wedding and bespoke events website for Bodakdev, Ahmedabad, engineered with Next.js 16, Framer Motion, dynamic case-study routes, and structured JSON-LD SEO.',
    overview: 'ANC Events presents luxury weddings across Udaipur, Jaipur, Goa, Jodhpur, and Ahmedabad with editorial typography, regional destination guides, and structured SEO.',
    problem: 'Luxury event brands require editorial pacing, instant page loads, and local/service search discoverability.',
    goals: ['Build dynamic routes for portfolio, services, destinations, and journal essays.', 'Generate dynamic `sitemap.ts`, `robots.ts`, and `Organization`/`LocalBusiness`/`Article` JSON-LD schemas.'],
    architecture: 'Next.js 16 App Router application with Tailwind CSS v4, Framer Motion, and typed `src/data/` modules.',
    frontendArchitecture: 'React 19 + Next.js 16 App Router with Cormorant Garamond + Inter typography and Framer Motion transitions.',
    backendArchitecture: 'Static/SSR Next.js routes with `src/lib/seo.ts` and `src/lib/structured-data.ts`.',
    dataArchitecture: 'Typed TypeScript content layer (`src/data/*`).',
    apiStructure: 'Static/SSR route architecture with consultation WhatsApp enquiry flow.',
    authWorkflow: 'Public marketing platform with no authentication surface.',
    securityEngineering: {
      implementedControls: ['Zero client-side secret exposure, static/SSR public routes, and dedicated client-discretion privacy policy route.'],
      testedControls: ['Production build & live Vercel deployment verified at `anc-events.vercel.app`.'],
      proposedImprovements: ['Add automated Playwright accessibility and metadata regression checks.']
    },
    security: 'Static/SSR public marketing architecture with zero client-side secret exposure.',
    modules: ['Filterable portfolio works', 'Service deep-dive pages', 'Regional destination hubs', 'Editorial journal', 'JSON-LD SEO & dynamic sitemap'],
    challenges: ['Balancing rich photography and Framer Motion with Core Web Vitals.'],
    decisions: ['Used Next.js App Router metadata APIs and typed data files for consistent canonical URLs.'],
    testing: 'Production build and live Vercel deployment verified (`anc-events.vercel.app`).',
    limitations: 'Static content layer requires repo commit for editorial updates unless paired with a CMS.',
    screenshots: ['assets/anc-events.webp', 'assets/projects/anc-events.svg'],
    futureImprovements: ['Integrate headless CMS previews if editorial cadence scales.']
  },
  {
    id: 'clippet-ai',
    legacyIds: [],
    title: 'Clippet AI | Digital Services & Freelancer Storefront',
    shortTitle: 'Clippet AI',
    category: 'Web Platform / Next.js & Sanity CMS',
    filterGroup: 'ai',
    featured: false,
    priority: 9,
    status: 'Completed',
    visibility: 'Private Repository',
    visualType: 'Project Screenshot',
    year: '2026',
    role: 'Frontend / Full-Stack Developer',
    contribution: 'Inspected local repository (`56a411b`): built Next.js TypeScript storefront routes (`categories`, `services`, `dashboard`, `my-orders`, `my-wallet`, `(auth)`) integrated with Sanity CMS.',
    thumbnail: 'assets/clippet.webp',
    githubUrl: null,
    repoNote: 'Private Repository (Clippet-AI — inspected locally at commit 56a411b)',
    liveUrl: null,
    techStack: ['Next.js', 'React', 'TypeScript', 'Sanity CMS', 'Tailwind CSS', 'Framer Motion', 'Swiper', 'Radix UI'],
    executiveSummary: 'Next.js and Sanity CMS digital services storefront featuring service categories, freelancer/user account routes (`dashboard`, `my-orders`, `my-profile`, `my-wallet`), and policy pages.',
    summary: 'A Next.js, TypeScript, and Sanity CMS services marketplace storefront featuring category browsing, user dashboard/orders/wallet views, and embedded Sanity Studio.',
    overview: 'Verified directly from local repository commit `56a411b`: Clippet AI combines a Next.js App Router storefront (`src/app/(auth)`, `categories`, `services`, `dashboard`, `my-orders`, `my-profile`, `my-wallet`, and legal/refund policy pages) with a `studio/` Sanity CMS backend.',
    problem: 'Digital service marketplaces require flexible CMS-driven category catalogs alongside structured order, wallet, and policy workflows.',
    goals: ['Integrate Sanity CMS (`@sanity/client`, `@sanity/image-url`) for dynamic service & category management.', 'Deliver responsive marketplace UI with Framer Motion, AOS, and Swiper.'],
    architecture: 'Next.js App Router frontend (`src/app`, `src/components`, `src/sanity`) paired with an embedded Sanity Studio (`studio/`).',
    frontendArchitecture: 'Next.js + React + TypeScript + Tailwind CSS + Radix UI + Framer Motion + Swiper.',
    backendArchitecture: 'Sanity CMS content API and structured data modules.',
    dataArchitecture: 'Sanity Studio schemas for service categories, listings, and marketplace metadata.',
    apiStructure: 'GROQ queries via `@sanity/client`.',
    authWorkflow: 'Route group `src/app/(auth)` managing user entry into `dashboard`, `my-orders`, `my-profile`, and `my-wallet`.',
    securityEngineering: {
      implementedControls: ['Separates public marketplace catalog routes from `(auth)` and user account sections; dedicated policy routes (`terms-and-conditions`, `freelancer-terms-and-conditions`, `refund-policy`).'],
      testedControls: ['Verified local package manifest and Next.js App Router file structure at commit `56a411b`.'],
      proposedImprovements: ['Add automated end-to-end payment/order webhook validation tests if live checkout is enabled.']
    },
    security: 'Separates public catalog routes from `(auth)` account routes; repository remains private.',
    modules: ['Service categories & catalog pages', 'Sanity CMS Studio integration', 'User dashboard, orders & wallet views', 'Legal, pricing & refund policy pages'],
    challenges: ['Integrating Sanity image optimization and responsive carousels without layout shifts.'],
    decisions: ['Adopted Sanity CMS (`studio/`) so non-technical operators can manage service listings.'],
    testing: 'Source structure and dependencies verified locally at commit `56a411b`.',
    limitations: 'Private repository without public deployment URL.',
    screenshots: ['assets/clippet.webp', 'assets/projects/clippet-ai.svg'],
    futureImprovements: ['Add server-side payment and order-state audit logs before public launch.']
  },
  {
    id: 'apnawebx',
    legacyIds: [],
    title: 'ApnaWebX | Business Website & Frontend Engineering',
    shortTitle: 'ApnaWebX',
    category: 'Agency Web / Frontend Engineering',
    filterGroup: 'frontend',
    featured: false,
    priority: 10,
    status: 'Completed',
    visibility: 'Private Repository',
    visualType: 'Project Screenshot',
    year: '2025',
    role: 'Full-Stack & Frontend Developer',
    contribution: 'Engineered responsive client-facing service showcase, SEO structure, and inquiry flows during tenure at ApnaWebX.',
    thumbnail: 'assets/apnawebx.webp',
    githubUrl: null,
    repoNote: 'Private Repository (ApnaWebX)',
    liveUrl: null,
    techStack: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'SEO'],
    executiveSummary: 'Agency web engineering build focused on responsive UI architecture, technical SEO, and client inquiry conversion.',
    summary: 'A business website and frontend engineering build focused on service presentation, responsive layouts, and client inquiry workflows.',
    overview: 'ApnaWebX represents business website and frontend engineering work aligned with Gunjan’s professional tenure at ApnaWebX (Jun 2025 – Nov 2025). The repository is private.',
    problem: 'Digital agencies require fast, trustworthy web presences that clearly communicate technical services and convert client inquiries.',
    goals: ['Deliver a clean, responsive agency showcase across mobile and desktop viewports.', 'Optimize page structure for search visibility and fast initial paint.'],
    architecture: 'Component-based frontend web architecture built with responsive CSS and Next.js/React patterns.',
    frontendArchitecture: 'Reusable UI sections built for cross-device responsiveness.',
    backendArchitecture: 'Form inquiry handling and SEO metadata setup.',
    dataArchitecture: 'Static/frontend-driven service views.',
    apiStructure: 'Contact/inquiry submission endpoints.',
    authWorkflow: 'Public informational site.',
    securityEngineering: {
      implementedControls: ['Private repository; zero client endpoints or internal keys exposed.'],
      testedControls: ['Cross-device responsiveness and form validation verified during agency delivery.'],
      proposedImprovements: ['Publish sanitized technical screenshots when cleared.']
    },
    security: 'Private repository; no client data or internal endpoints exposed.',
    modules: ['Service offerings presentation', 'Responsive navigation & layout', 'Client contact inquiry workflow'],
    challenges: ['Maintaining fast load performance alongside rich visual sections on mobile devices.'],
    decisions: ['Prioritized reusable UI sections and clean SEO semantics.'],
    testing: 'Cross-device responsiveness verified during agency delivery.',
    limitations: 'Private repository.',
    screenshots: ['assets/apnawebx.webp', 'assets/projects/apnawebx.svg'],
    futureImprovements: ['Add public case study screenshots when cleared by the organization.']
  },
  {
    id: 'tri-academy',
    legacyIds: ['gunjan-academy'],
    title: 'Tri Academy | Educational Website & Sanity CMS Integration',
    shortTitle: 'Tri Academy',
    category: 'EdTech / Web Platform & CMS',
    filterGroup: 'frontend',
    featured: false,
    priority: 11,
    status: 'Completed',
    visibility: 'Private Repository',
    visualType: 'Architecture Illustration',
    year: '2025',
    role: 'Full-Stack / Frontend Developer',
    contribution: 'Built Next.js 15 + React 19 educational platform (`education-main`) integrated with Sanity Studio (`education-main-studio`) for CMS-managed courses.',
    thumbnail: 'assets/projects/tri-academy.svg',
    githubUrl: null,
    repoNote: 'Private Repository (tri-academy — inspected locally at commit 6cbaf07)',
    liveUrl: null,
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Sanity CMS (next-sanity)', 'Tailwind CSS v4', 'Framer Motion', 'AOS'],
    executiveSummary: 'Educational web platform (`education-main`) paired with a dedicated Sanity CMS studio (`education-main-studio`) for structured curriculum and course publishing.',
    summary: 'An educational website built with Next.js 15, React 19, Tailwind CSS v4, and `next-sanity` paired with a dedicated Sanity Studio (`education-main-studio`) for CMS-managed course content.',
    overview: 'Verified locally at commit `6cbaf07`: Tri Academy consists of `education-main` (Next.js 15.3.1, React 19, TypeScript, `next-sanity`, Framer Motion, AOS) and `education-main-studio` (Sanity CMS) so educators can update courses cleanly.',
    problem: 'Educational institutes often struggle to keep course schedules and curriculum updates current without developer intervention.',
    goals: ['Integrate `next-sanity` CMS workflows for non-technical course updates.', 'Provide a mobile-friendly, engaging course catalog with Framer Motion and AOS.'],
    architecture: 'Two-workspace setup (`education-main` Next.js 15 frontend + `education-main-studio` Sanity CMS).',
    frontendArchitecture: 'Next.js 15 App Router with React 19, Tailwind CSS v4, Framer Motion, and AOS.',
    backendArchitecture: 'Sanity CMS content studio (`education-main-studio`) queried via `next-sanity`.',
    dataArchitecture: 'Structured Sanity CMS schemas for courses, modules, and announcements.',
    apiStructure: 'GROQ queries via `next-sanity`.',
    authWorkflow: 'Sanity Studio authentication governs CMS editors; public site is read-only.',
    securityEngineering: {
      implementedControls: ['Separates editorial Sanity Studio (`education-main-studio`) access from the public read-only Next.js storefront.'],
      testedControls: ['Verified local package manifest and project structure at commit `6cbaf07`.'],
      proposedImprovements: ['Add automated link-checking and structured Course JSON-LD schema markup.']
    },
    security: 'Private repository; CMS administrative access restricted to authorized Sanity Studio editors.',
    modules: ['Course catalog & curriculum views', 'Dedicated Sanity Studio (`education-main-studio`)', 'Responsive student navigation'],
    challenges: ['Structuring CMS schemas so curriculum pages render consistently across varying content lengths.'],
    decisions: ['Separated `education-main` and `education-main-studio` cleanly for independent CMS management.'],
    testing: 'Source structure and dependencies verified locally at commit `6cbaf07`.',
    limitations: 'Private repository without public deployment URL.',
    screenshots: ['assets/projects/tri-academy.svg'],
    futureImprovements: ['Add student inquiry analytics and structured Course schema markup.']
  },
  {
    id: 'bill-system',
    legacyIds: [],
    title: 'Bill System | Next.js & MongoDB Invoice Generator',
    shortTitle: 'Bill System',
    category: 'Business Utility / Full-Stack',
    filterGroup: 'fullstack',
    featured: false,
    priority: 12,
    status: 'Completed',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2025',
    role: 'Full-Stack Developer',
    contribution: 'Developed Next.js 15 + MongoDB invoice persistence, number-to-words formatting, and jsPDF/Puppeteer PDF rendering.',
    thumbnail: 'assets/billingsystem.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/Bill-System',
    liveUrl: null,
    techStack: ['Next.js 15', 'TypeScript', 'MongoDB', 'Mongoose', 'Tailwind CSS v4', 'jsPDF', 'Puppeteer'],
    executiveSummary: 'TypeScript Next.js 15 + MongoDB billing application supporting structured invoice generation, amount-in-words conversion, and PDF export.',
    summary: 'A Next.js and MongoDB billing application supporting structured invoice generation, amount-in-words conversion, and PDF export via jsPDF, html2canvas, and Puppeteer.',
    overview: 'Bill System is a public TypeScript Next.js 15 project designed for generating printable and downloadable business invoices persisted in MongoDB.',
    problem: 'Manual invoice creation in spreadsheets leads to formatting errors and inconsistent numbering.',
    goals: ['Persist invoices reliably in MongoDB via Mongoose.', 'Convert numeric totals into words automatically and export clean PDFs.'],
    architecture: 'Next.js 15 App Router with MongoDB/Mongoose persistence and client/server PDF rendering (`jsPDF`, `html2canvas`, `puppeteer`).',
    frontendArchitecture: 'Next.js 15 + React 19 + Tailwind CSS v4.',
    backendArchitecture: 'Next.js route handlers connecting to MongoDB via Mongoose.',
    dataArchitecture: 'Mongoose schemas for invoice line items and totals.',
    apiStructure: 'Invoice CRUD endpoints.',
    authWorkflow: 'Internal utility setup; authentication planned for multi-user deployment.',
    securityEngineering: {
      implementedControls: ['Environment-configured MongoDB credentials via `dotenv`.'],
      testedControls: ['Verified invoice calculations and PDF export locally.'],
      proposedImprovements: ['Add user authentication and strict HTML escaping in Puppeteer PDF templates to prevent server-side PDF XSS.']
    },
    security: 'Environment-configured MongoDB credentials via `dotenv`.',
    modules: ['Invoice creation & calculation', 'Number-to-words formatting', 'PDF rendering & export'],
    challenges: ['Keeping PDF layout fidelity identical to the web preview across screen sizes.'],
    decisions: ['Combined `jsPDF`/`html2canvas` with Puppeteer support for reliable print exports.'],
    testing: 'Verified invoice calculations and PDF export locally.',
    limitations: 'Single-tenant utility without user authentication.',
    screenshots: ['assets/billingsystem.webp', 'assets/projects/bill-system.svg'],
    futureImprovements: ['Add user authentication and multi-company tax profile templates.']
  },
  {
    id: 'drona-hq',
    legacyIds: [],
    title: 'Drona HQ | Frontend Web Application',
    shortTitle: 'Drona HQ',
    category: 'Frontend Engineering / React',
    filterGroup: 'frontend',
    featured: false,
    priority: 13,
    status: 'Completed',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2025',
    role: 'Frontend Developer',
    contribution: 'Built modular React components and pages deployed live on Vercel (`drona-hq.vercel.app`).',
    thumbnail: 'assets/drona.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/Drona-HQ',
    liveUrl: 'https://drona-hq.vercel.app',
    techStack: ['React', 'JavaScript', 'React Router', 'Axios', 'CSS3', 'Vercel'],
    executiveSummary: 'Component-based React web application deployed on Vercel featuring modular pages, routing, and API integration.',
    summary: 'A component-based React web application deployed on Vercel featuring modular pages, React Router navigation, and interactive frontend views.',
    overview: 'Drona HQ is a public React application organized into reusable `src/components/` and `src/pages/` modules, deployed live on Vercel.',
    problem: 'Delivering a clean, responsive React frontend with clear page and component separation.',
    goals: ['Structure modular React views and deploy cleanly to Vercel.'],
    architecture: 'Create React App SPA with `src/components/`, `src/pages/`, and React Router.',
    frontendArchitecture: 'React + React Router + Axios + Testing Library baseline.',
    backendArchitecture: 'Static frontend consuming external API endpoints.',
    dataArchitecture: 'Client-side component state.',
    apiStructure: 'Axios REST client.',
    authWorkflow: 'Client-side routing.',
    securityEngineering: {
      implementedControls: ['Static client-side deployment with zero secret exposure.'],
      testedControls: ['Live Vercel deployment verified at `drona-hq.vercel.app`.'],
      proposedImprovements: ['Migrate build tooling from CRA to Vite or Next.js for reduced bundle size and dependency hygiene.']
    },
    security: 'Static client-side deployment with zero secret exposure.',
    modules: ['Modular page views', 'Reusable UI components', 'Vercel production deployment'],
    challenges: ['Ensuring consistent layout responsiveness across breakpoints.'],
    decisions: ['Organized UI into clean page-level and component-level modules.'],
    testing: 'Live deployment verified at `drona-hq.vercel.app`.',
    limitations: 'Uses Create React App build pipeline.',
    screenshots: ['assets/drona.webp', 'assets/projects/drona-hq.svg'],
    futureImprovements: ['Migrate build tooling from CRA to Vite or Next.js.']
  },
  // Early Projects / Learning Archive
  {
    id: 'library-system',
    legacyIds: ['library'],
    title: 'Library Management System',
    shortTitle: 'Library System',
    category: 'Early Projects / Learning Archive',
    filterGroup: 'archive',
    featured: false,
    priority: 14,
    status: 'Archived',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2024',
    role: 'Backend & Full-Stack Student Project',
    contribution: 'Implemented Express server, JWT auth middleware, Mongoose schemas, Multer file uploads, and input validation.',
    thumbnail: 'assets/library.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/librarySystem',
    liveUrl: null,
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs', 'express-validator', 'Multer'],
    executiveSummary: 'Foundational BCA backend project implementing Express routing, JWT auth middleware, bcryptjs hashing, and Mongoose inventory CRUD.',
    summary: 'An early Node.js and Express backend project implementing JWT authentication, Mongoose models, input validation, and file uploads for library inventory workflows.',
    overview: 'Built during Gunjan’s BCA studies in 2024, this project served as a foundational backend learning milestone using Express, Mongoose, `bcryptjs`, `jsonwebtoken`, `express-validator`, and `multer`.',
    problem: 'Understanding REST API structure, password hashing, and MongoDB schema relationships from scratch.',
    goals: ['Practice Express routing, middleware auth, and Mongoose CRUD operations.'],
    architecture: 'Express server (`server.js`) with `config/`, `middleware/`, `models/`, and `routes/`.',
    frontendArchitecture: 'Backend API focused.',
    backendArchitecture: 'Express + Mongoose + Multer + JWT middleware.',
    dataArchitecture: 'MongoDB collections managed via Mongoose 8.',
    apiStructure: 'REST routes under `routes/`.',
    authWorkflow: 'JWT verification middleware + `bcryptjs` hashing.',
    securityEngineering: {
      implementedControls: ['Uses `bcryptjs` password hashing, JWT verification middleware, and `express-validator` request checks.'],
      testedControls: ['Manual API testing during coursework.'],
      proposedImprovements: ['Preserved as an early learning archive milestone.']
    },
    security: 'Uses `bcryptjs` password hashing, JWT verification middleware, and `express-validator` request checks.',
    modules: ['JWT auth middleware', 'Book & member Mongoose models', 'Input validation & Multer uploads'],
    challenges: ['Learning middleware chaining and clean error handling in Express.'],
    decisions: ['Separated route definitions, models, and auth middleware into dedicated directories.'],
    testing: 'Manual API testing during coursework.',
    limitations: 'Early academic milestone.',
    screenshots: ['assets/library.webp'],
    futureImprovements: ['Preserved as an early learning archive milestone.']
  },
  {
    id: 'music-player',
    legacyIds: ['music'],
    title: 'My Music Player (Spotify Reference)',
    shortTitle: 'Music Player',
    category: 'Early Projects / Learning Archive',
    filterGroup: 'archive',
    featured: false,
    priority: 15,
    status: 'Archived',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2024–2025',
    role: 'Frontend Learner',
    contribution: 'Built custom HTML5 Audio API playback controls, playlist switching, and responsive CSS layout.',
    thumbnail: 'assets/musicplayer.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/Spotify--refrence',
    liveUrl: null,
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'HTML5 Audio API'],
    executiveSummary: 'Early pure-JavaScript web audio player learning project exploring DOM state and the HTML5 Audio API.',
    summary: 'An early pure-JavaScript web audio player learning project featuring custom playback controls, progress seek bar, and playlist switching.',
    overview: 'Created while mastering DOM manipulation and the HTML5 Audio API without frontend frameworks.',
    problem: 'Learning browser audio event handling, custom UI controls, and responsive Flexbox/Grid styling.',
    goals: ['Implement play/pause, seek, volume, and track switching in vanilla JavaScript.'],
    architecture: 'Static HTML, CSS, and vanilla JS audio controller.',
    frontendArchitecture: 'Vanilla HTML5, CSS3, and DOM JavaScript.',
    backendArchitecture: 'Static client-side assets.',
    dataArchitecture: 'Local track metadata array.',
    apiStructure: 'None (client-side Web Audio).',
    authWorkflow: 'None.',
    securityEngineering: {
      implementedControls: ['Static client-side project with no external APIs or credentials.'],
      testedControls: ['Manual playback verification in browser.'],
      proposedImprovements: ['Preserved in the Early Projects Archive.']
    },
    security: 'Static client-side project.',
    modules: ['HTML5 Audio playback controller', 'Playlist & track UI', 'Custom progress bar'],
    challenges: ['Synchronizing audio timeupdate events smoothly with custom seek sliders.'],
    decisions: ['Built without external libraries to master core Web APIs.'],
    testing: 'Verified playback across desktop and mobile browsers.',
    limitations: 'Early static practice project.',
    screenshots: ['assets/musicplayer.webp'],
    futureImprovements: ['Preserved in the Early Projects Archive.']
  },
  {
    id: 'netflix-clone',
    legacyIds: ['netflix'],
    title: 'Netflix UI Clone',
    shortTitle: 'Netflix UI Clone',
    category: 'Early Projects / Learning Archive',
    filterGroup: 'archive',
    featured: false,
    priority: 16,
    status: 'Archived',
    visibility: 'Public Repository',
    visualType: 'Project Screenshot',
    year: '2024–2025',
    role: 'Frontend Learner',
    contribution: 'Practiced responsive streaming UI layout, category carousels, and card hover styling.',
    thumbnail: 'assets/netflix.webp',
    githubUrl: 'https://github.com/gunjansinghpawar/Netflix--UI',
    liveUrl: null,
    techStack: ['React.js', 'Tailwind CSS', 'TMDB API'],
    executiveSummary: 'Early UI layout study practicing responsive grid layouts, horizontal carousels, and dark-mode visual hierarchy.',
    summary: 'An early frontend UI practice project exploring responsive streaming layouts, category rows, and card hover states.',
    overview: 'Early UI layout study replicating streaming catalog grids and responsive hero banners.',
    problem: 'Practicing responsive grid layouts, horizontal carousels, and dark-mode visual hierarchy.',
    goals: ['Build a responsive streaming-style interface and practice API data rendering.'],
    architecture: 'Frontend React UI layout.',
    frontendArchitecture: 'React + Tailwind CSS.',
    backendArchitecture: 'Client-side.',
    dataArchitecture: 'External movie metadata display.',
    apiStructure: 'Static/API fetch layout.',
    authWorkflow: 'None.',
    securityEngineering: {
      implementedControls: ['Static UI practice project.'],
      testedControls: ['Visual responsiveness check.'],
      proposedImprovements: ['Preserved in the Early Projects Archive.']
    },
    security: 'Static UI practice project.',
    modules: ['Hero banner', 'Category row carousels', 'Responsive card grid'],
    challenges: ['Managing responsive aspect ratios across varying poster sizes.'],
    decisions: ['Used utility CSS styling for rapid layout iteration.'],
    testing: 'Visual responsiveness check.',
    limitations: 'Early static UI practice project.',
    screenshots: ['assets/netflix.webp'],
    futureImprovements: ['Preserved in the Early Projects Archive.']
  },
  {
    id: 'textutils',
    legacyIds: [],
    title: 'TextUtils | React Text Utility',
    shortTitle: 'TextUtils',
    category: 'Early Projects / Learning Archive',
    filterGroup: 'archive',
    featured: false,
    priority: 17,
    status: 'Archived',
    visibility: 'Public Repository',
    visualType: 'Architecture Illustration',
    year: '2024',
    role: 'Frontend Learner',
    contribution: 'Built and deployed client-side React text manipulation tool on Vercel.',
    thumbnail: 'assets/projects/textutils.svg',
    githubUrl: 'https://github.com/gunjansinghpawar/TextUtils',
    liveUrl: 'https://textutils-wine-psi.vercel.app',
    techStack: ['React', 'JavaScript', 'Bootstrap', 'Vercel'],
    executiveSummary: 'Early deployed React utility app performing 100% client-side text case transformation and word/character analytics.',
    summary: 'An early React utility app for transforming text case, removing extra whitespace, and counting words and reading time.',
    overview: 'One of Gunjan’s earliest deployed React applications, still live on Vercel.',
    problem: 'Learning React state hooks (`useState`), controlled textareas, and component props.',
    goals: ['Build and deploy a fast client-side text manipulation tool.'],
    architecture: 'React SPA deployed on Vercel.',
    frontendArchitecture: 'React + Bootstrap.',
    backendArchitecture: 'Client-side only.',
    dataArchitecture: 'Ephemeral React component state.',
    apiStructure: 'None.',
    authWorkflow: 'None.',
    securityEngineering: {
      implementedControls: ['100% client-side processing; no user input leaves the browser.'],
      testedControls: ['Live at `textutils-wine-psi.vercel.app`.'],
      proposedImprovements: ['Preserved in the Early Projects Archive.']
    },
    security: 'Client-side only; no data leaves the browser.',
    modules: ['Case converter', 'Word/character counter', 'Theme toggle'],
    challenges: ['Handling edge cases like empty whitespace splits in word counters.'],
    decisions: ['Kept processing 100% client-side for instant feedback.'],
    testing: 'Live at `textutils-wine-psi.vercel.app`.',
    limitations: 'Early learning project.',
    screenshots: ['assets/projects/textutils.svg'],
    futureImprovements: ['Preserved in the Early Projects Archive.']
  }
];
