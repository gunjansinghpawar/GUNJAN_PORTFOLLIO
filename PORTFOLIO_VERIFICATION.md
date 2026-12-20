# Portfolio Source-Code Verification Report

Generated: 2026-12-18  
Purpose: Private/development audit record verifying every project claim, commit reference, technology stack, security control, and repository visibility before publication. **No `.env` files, credentials, or secrets were exposed.**

---

## 1. Repository & Evidence Matrix

| Project | Repository / Source | Commit Ref | Visibility | Key Files Reviewed | Verified Stack & Controls | Deployment Status |
|---|---|---|---|---|---|---|
| **CommerceX** | `gunjansinghpawar/Multi-Tenant-Ecommerce-SaaS` | `84fb16e` | Public | `README.md`, `package.json`, `packages/database/prisma/schema.prisma`, `packages/security/src/index.ts`, `tests/security/tenant-isolation.test.ts`, `scripts/security-check.js` | Next.js 15, React 19, TypeScript, Turborepo, Supabase PostgreSQL + Prisma (`Tenant`, `Membership`, `AuditLog`, `Session`), MongoDB/Mongoose, Redis (`ioredis`), BullMQ, `zodSanitizedHtml`, `zodSecureUrl` SSRF guard, Prisma `$extends` (`createTenantScopedClient`) tested in Vitest | Not publicly deployed (`In Progress`) |
| **Trusted HR Consultancy** | `hetvora-website-development` (local) | `921bd1d` | Private | `package.json`, `FEATURE_VERIFICATION_MATRIX.md`, `SECURITY_AND_PERMISSIONS.md`, `app/api/*`, `supabase/*` | Next.js, TypeScript, Supabase RLS & private storage (60s signed resume URLs, `candidate-profile-images` magic-byte checks), `ioredis`, `nodemailer`, `firebase`, `sanitize-html`, SWR; `requireAdmin` returned `401` on 11/11 unauthenticated probes; `CRON_SECRET` `timingSafeEqual`; 48/48 build pages + 18/18 tests passed | Private client repo (external SMTP/FCM live smoke test noted) |
| **Brainstax ERP** | `gunjansinghpawar/brainstax` | `2250c2c` | Public | `package.json`, `URLS.tsx`, `app/dashboard`, `app/login`, `backend/server.ts` | Next.js 16, React 19, TypeScript, Redux Toolkit + Persist, Express, MongoDB/Mongoose 8, JWT, `bcryptjs`, explicit CORS origin allowlist (`credentials: true`) in `backend/server.ts` | No live public URL |
| **Medico AI** | `gunjansinghpawar/medico-ai` | `761ac20` | Public | `package.json`, `src/README.md`, `src/lib/healthSafety.ts`, `src/middleware.ts`, `src/models/*` | Next.js 15, TypeScript, Genkit + Google GenAI, MongoDB/Mongoose (15+ models), Zustand, `pdf-parse`, `mammoth`, `RED_FLAG_KEYWORDS` emergency safety filter, `refreshToken` middleware separation, `ENCRYPTION_PASSWORD` chat storage; explicitly non-diagnostic | Live: `chatbot-alpha-navy-13.vercel.app` |
| **Eventlo** | User-verified architectural spec (separate from `eventos` prototype `1a0a4c1`) | N/A | Private | Corrected per Section 13 specification | PostgreSQL, Prisma ORM, Express/Node auth middleware, organization-level role checks, subscription limits, event & task management, Socket.IO (explicitly NOT MongoDB) | Private |
| **DJ Tours & Travels** | `frontend-djtoursandtravels` / `backend-djtoursandtravels` | `41f8df7` / `7ffacc9` | Public | `package.json`, `routes/*` (`tripRoutes`, `blogRoutes`, `userRoutes`, `contactInfoRoutes`) | React 18, Vite, Redux Toolkit, Formik/Yup, Express, MongoDB/Mongoose, Passport Google/Facebook/JWT, `helmet`, `express-rate-limit`, `express-validator`, `winston` | Live: `frontend-djtoursandtravels.vercel.app` & `backend-djtoursandtravels.vercel.app` |
| **ANC Events** | `gunjansinghpawar/anc-events` | `cfef4b7` | Public | `README.md`, `package.json`, `src/app/*`, `src/lib/seo.ts`, `src/lib/structured-data.ts` | Next.js 16, React 19, TypeScript, Tailwind v4, Framer Motion, JSON-LD SEO | Live: `anc-events.vercel.app` |
| **Clippet AI** | `Clippet-AI` (local) | `56a411b` | Private | `package.json`, `src/app/*` (`categories`, `services`, `dashboard`, `my-orders`, `my-wallet`, `(auth)`, `studio/`) | Next.js, React, TypeScript, Sanity CMS (`@sanity/client`), Tailwind CSS, Framer Motion, Swiper, Radix UI | No live public URL |
| **Tri Academy** | `tri-academy` (local) | `6cbaf07` | Private | `education-main/package.json`, directory layout (`education-main-studio`) | Next.js 15, React 19, TypeScript, `next-sanity`, Tailwind CSS v4, Framer Motion, AOS | No live public URL |
| **Bill System** | `gunjansinghpawar/Bill-System` | Public | Public | `package.json` | Next.js 15, TypeScript, MongoDB/Mongoose, `jsPDF`, `html2canvas`, `puppeteer`, `number-to-words` | No live URL |
| **Drona HQ** | `gunjansinghpawar/Drona-HQ` | `fc7605a` | Public | `package.json`, `src/*` | React, React Router, Axios, Testing Library | Live: `drona-hq.vercel.app` |
| **Archive Projects** | `librarySystem`, `Spotify--refrence`, `Netflix--UI`, `TextUtils` | Public | Public | `librarySystem/package.json`, root assets | Early BCA/frontend practice builds | `TextUtils` live on Vercel |

---

## 2. Unverified Claims Removed / Corrected

1. **Eventlo Database**: Corrected from MongoDB to **PostgreSQL and Prisma** with organization-level role checks, auth middleware, subscription limits, and Socket.IO.
2. **Trusted HR Consultancy Gaps**: Explicitly documented that no `/blog`, `/employer-dashboard`, or candidate self-edit/re-upload portal exists in the verified codebase; resume downloads are signed 60s admin URLs (`401` unauthenticated).
3. **BCA CGPA**: Corrected from `7.35/9.0` to **`7.35 / 10.0`** (June 2023 – March 2026, SVGU, final-year project Medico Healthbot AI); added **MCA at SSGIT (GTU)** as Currently Pursuing.
4. **Clippet AI & Tri Academy**: Replaced vague private placeholder text with verified dependencies and routes from local commits `56a411b` and `6cbaf07`.
5. **Cybersecurity Work**: Clearly separated verified AppSec code controls from `In Progress` study (`30 Days of OSINT` Days 1–8 completed, Days 9–30 `Upcoming`), simulated triage labs (`soc-dashboard.html`, `security-labs.html`), and `Planned Projects` (`SENTINEL X`, `Android Malware Forensics`).
6. **Secret / Env Audit**: Verified `git ls-files` in `GUNJAN_PORTFOLLIO` contains zero tracked `.env`, `.pem`, `.key`, or credential files.
