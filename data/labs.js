window.SECURITY_LABS = [
  {
    id: 'lab-01-suspicious-login',
    title: 'Lab 01: Suspicious Login Investigation',
    difficulty: 'Beginner',
    category: 'Identity & Auth',
    background: 'A simulated SaaS admin account (`ops_admin`) authenticated successfully outside normal business hours from an unfamiliar ASN immediately after a session token refresh anomaly.',
    evidence: [
      'Source IP: 203.0.113.45 (RFC 5737 TEST-NET-3 documentation IP)',
      'User-Agent mismatch: switched from Chrome/Windows to headless curl/Linux within 4 minutes',
      'Geo-velocity anomaly: Ahmedabad (09:05 UTC) -> Frankfurt simulated egress (09:09 UTC)'
    ],
    timeline: [
      '09:05:11 UTC — Normal login from corporate IP 192.0.2.15',
      '09:08:50 UTC — Refresh token replayed from 203.0.113.45',
      '09:09:02 UTC — Export endpoint `/api/admin/users/export` invoked'
    ],
    logs: `2026-12-17T09:05:11Z auth_ok user=ops_admin ip=192.0.2.15 ua="Mozilla/5.0 Windows"\n2026-12-17T09:08:50Z token_refresh user=ops_admin ip=203.0.113.45 ua="curl/8.4.0"\n2026-12-17T09:09:02Z api_access path="/api/admin/users/export" status=200 ip=203.0.113.45`,
    objectives: ['Correlate IP and User-Agent shift across timestamps', 'Identify potential session hijacking vs legitimate travel', 'Determine immediate containment steps'],
    classificationOptions: [
      { label: 'True Positive — Suspected Session / Token Hijacking (Revoke & Escalate)', correct: true, feedback: 'Correct! Impossible travel (4 min) paired with a User-Agent shift to curl and immediate bulk export strongly indicates stolen session/refresh token misuse.' },
      { label: 'False Positive — Normal User Browser Update', correct: false, feedback: 'A browser update does not explain a 4-minute cross-continent IP shift to curl followed by an export API call.' }
    ],
    findings: 'Refresh token reuse from an unapproved IP and CLI User-Agent enabled unauthorized administrative export.',
    defensiveResponse: ['Revoke active refresh/session tokens immediately', 'Bind refresh tokens with rotation + anomaly detection', 'Require step-up MFA for bulk administrative exports'],
    mitreReferences: ['TA0006 Credential Access', 'T1528 Steal Application Access Token', 'T1078 Valid Accounts'],
    learningOutcomes: ['Recognizing impossible travel + User-Agent divergence in web app logs.']
  },
  {
    id: 'lab-02-brute-force',
    title: 'Lab 02: Brute-Force Authentication Alert',
    difficulty: 'Beginner',
    category: 'Authentication',
    background: 'The simulated SIEM fired an alert after `/api/auth/login` logged 36 HTTP 401 failures in 3 minutes targeting three user accounts.',
    evidence: ['36 failed POST /api/auth/login requests from 198.51.100.78', 'Final attempt on `finance_lead` returned HTTP 200', 'Rate-limit header missing on legacy v1 auth route'],
    timeline: ['12:10:00 UTC — Rapid 401 burst begins', '12:12:41 UTC — 35th failure logged', '12:12:55 UTC — HTTP 200 login succeeded for finance_lead'],
    logs: `12:10:02Z POST /api/auth/login 401 ip=198.51.100.78 user=admin\n12:11:19Z POST /api/auth/login 401 ip=198.51.100.78 user=hr_mgr\n12:12:55Z POST /api/auth/login 200 ip=198.51.100.78 user=finance_lead`,
    objectives: ['Distinguish password spraying from single-user typo', 'Confirm whether any account succeeded', 'Recommend application + SOC controls'],
    classificationOptions: [
      { label: 'True Positive — Password Spray / Brute Force with Confirmed Compromise', correct: true, feedback: 'Correct! Multiple usernames targeted rapidly followed by a 200 OK requires immediate password reset and session revocation for finance_lead.' },
      { label: 'Informational — Ignore because rate limiting will handle it', correct: false, feedback: 'The legacy v1 route lacked rate limiting and an account actually authenticated (HTTP 200).' }
    ],
    findings: 'Multi-account password spray succeeded against a legacy route missing express-rate-limit enforcement.',
    defensiveResponse: ['Revoke `finance_lead` sessions and force password + MFA reset', 'Apply `express-rate-limit` / Redis sliding-window lockouts consistently across all auth routes'],
    mitreReferences: ['T1110.003 Password Spraying', 'T1078 Valid Accounts'],
    learningOutcomes: ['Correlating HTTP 401 bursts with subsequent HTTP 200 outcomes.']
  },
  {
    id: 'lab-03-phishing-email',
    title: 'Lab 03: Phishing Email Header & Link Analysis',
    difficulty: 'Beginner',
    category: 'Email & OSINT',
    background: 'An employee forwarded a suspicious "Urgent Payroll Password Reset" email for SOC inspection.',
    evidence: ['From: "IT Support <support@example[.]com>" vs Reply-To: "verify@payrolI-portal[.]example.invalid"', 'SPF: fail (sender IP 203.0.113.99 not in SPF record)', 'Homoglyph domain using capital I in place of lowercase l'],
    timeline: ['08:14:00 UTC — Email received by mail gateway', '08:16:30 UTC — User reported email prior to clicking'],
    logs: `Return-Path: <bounce@payrolI-portal.example.invalid>\nAuthentication-Results: spf=fail smtp.mailfrom=payrolI-portal.example.invalid; dmarc=fail`,
    objectives: ['Inspect SPF/DKIM/DMARC alignment', 'Spot homoglyph lookalike domains', 'Verify whether user clicked the link'],
    classificationOptions: [
      { label: 'True Positive — Credential Harvesting Phishing Attempt (Block & Quarantine)', correct: true, feedback: 'Correct! SPF/DMARC failure + Reply-To mismatch + lookalike homoglyph domain confirm phishing.' },
      { label: 'False Positive — Legitimate Internal Payroll Update', correct: false, feedback: 'Internal payroll mail would align with corporate SPF/DMARC and not redirect Reply-To to a lookalike domain.' }
    ],
    findings: 'External spoofing attempt caught by SPF/DMARC mismatch and lookalike Reply-To domain.',
    defensiveResponse: ['Quarantine identical messages across mailboxes', 'Block lookalike domain at DNS/secure email gateway', 'Confirm zero clicks in proxy logs'],
    mitreReferences: ['T1566.002 Spearphishing Link'],
    learningOutcomes: ['Reading email Authentication-Results headers and defanging indicators.']
  },
  {
    id: 'lab-04-network-beacon',
    title: 'Lab 04: Unusual Outbound DNS Beaconing',
    difficulty: 'Intermediate',
    category: 'Network Traffic',
    background: 'Simulated DNS telemetry shows a lab workstation querying an unrecognized `.example.invalid` domain every 60 seconds.',
    evidence: ['Host: 172.16.8.42', 'Exact 60-second cadence across 18 consecutive minutes', 'Domain registered < 48 hours ago in synthetic scenario'],
    timeline: ['10:00:15Z DNS A auth-sync[.]example.invalid', '10:01:15Z DNS A auth-sync[.]example.invalid', '10:02:15Z DNS A auth-sync[.]example.invalid'],
    logs: `10:00:15Z src=172.16.8.42 qtype=A qname=auth-sync.example.invalid rcode=NXDOMAIN\n10:01:15Z src=172.16.8.42 qtype=A qname=auth-sync.example.invalid rcode=NXDOMAIN`,
    objectives: ['Identify machine-like periodicity', 'Isolate the originating host for process inspection'],
    classificationOptions: [
      { label: 'True Positive — Suspected Automated C2 Beacon (Isolate Host & Inspect Processes)', correct: true, feedback: 'Correct! Fixed-interval DNS queries to an unknown young domain are strong C2 beaconing indicators.' },
      { label: 'Benign — Normal Human Browsing', correct: false, feedback: 'Human browsing does not emit exact 60-second repeating DNS requests.' }
    ],
    findings: 'Periodic DNS beaconing pattern originating from synthetic workstation 172.16.8.42.',
    defensiveResponse: ['Network-contain host via EDR/VLAN isolation', 'Check active processes/scheduled tasks on 172.16.8.42'],
    mitreReferences: ['T1071.004 DNS Application Layer Protocol'],
    learningOutcomes: ['Spotting low-volume rhythmic beaconing in DNS logs.']
  },
  {
    id: 'lab-05-powershell',
    title: 'Lab 05: Suspicious Encoded PowerShell Execution',
    difficulty: 'Intermediate',
    category: 'Endpoint / Sysmon',
    background: 'Sysmon Event ID 1 flagged `WINWORD.EXE` spawning `powershell.exe` with `-EncodedCommand`.',
    evidence: ['ParentImage: C:\\Program Files\\Microsoft Office\\WINWORD.EXE', 'CommandLine: powershell.exe -NoP -W Hidden -Enc VwByAGkAdABlAC0ASABvAHMAdAAgACIAUwBpAG0AIgA=', 'Base64 decodes safely in this lab to: Write-Host "Sim"'],
    timeline: ['09:05:30Z User opened invoice_preview.docm', '09:05:38Z Sysmon Event ID 1 logged child powershell.exe'],
    logs: `Sysmon EventID=1 ParentImage=WINWORD.EXE Image=powershell.exe CommandLine="powershell.exe -NoP -W Hidden -Enc ..."`,
    objectives: ['Evaluate anomalous Office -> Shell parent-child relationship', 'Safely decode Base64 strings without executing them'],
    classificationOptions: [
      { label: 'True Positive — Suspicious Macro Execution Pattern (Contain & Inspect Script)', correct: true, feedback: 'Correct! Office applications spawning hidden encoded PowerShell is a classic initial execution indicator.' },
      { label: 'Benign — Standard Windows Update Task', correct: false, feedback: 'Windows Update never launches from WINWORD.EXE with -WindowStyle Hidden.' }
    ],
    findings: 'Macro-triggered hidden PowerShell execution detected via Sysmon Event ID 1.',
    defensiveResponse: ['Isolate endpoint and inspect decoded script + network connections', 'Restrict Office child-process spawning via Attack Surface Reduction (ASR) rules'],
    mitreReferences: ['T1059.001 PowerShell', 'T1204.002 Malicious File'],
    learningOutcomes: ['Using Sysmon parent-child process telemetry to catch script abuse.']
  },
  {
    id: 'lab-06-malware-triage',
    title: 'Lab 06: Potential Malware File Hash & Persistence Triage',
    difficulty: 'Intermediate',
    category: 'Malware & Endpoint',
    background: 'Endpoint telemetry alerted on an unsigned binary written to `C:\\Users\\Public\\updater.exe` followed by a Run key registry modification.',
    evidence: ['Path: C:\\Users\\Public\\updater.exe (unusual user-writable directory)', 'Sysmon Event ID 13: Registry Run key added', 'Synthetic SHA-256 hash flagged in demo threat feed'],
    timeline: ['14:20:04Z FileCreate C:\\Users\\Public\\updater.exe', '14:20:09Z RegSetValue HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'],
    logs: `Sysmon EventID=11 TargetFilename=C:\\Users\\Public\\updater.exe\nSysmon EventID=13 TargetObject=HKCU\\...\\Run\\SysUpdater`,
    objectives: ['Correlate file drop in writable path with persistence registry write', 'Preserve hash and binary in quarantine'],
    classificationOptions: [
      { label: 'True Positive — Unsigned Binary Drop + Registry Run Key Persistence', correct: true, feedback: 'Correct! Dropping an unsigned executable in C:\\Users\\Public and adding a Run key indicates persistence.' },
      { label: 'False Positive — Signed OS Driver', correct: false, feedback: 'Signed OS drivers reside in System32\\drivers, not C:\\Users\\Public.' }
    ],
    findings: 'Persistence established via HKCU Run key pointing to an unsigned public-folder binary.',
    defensiveResponse: ['Quarantine endpoint, capture SHA-256 hash, remove unauthorized Run key during remediation'],
    mitreReferences: ['T1547.001 Registry Run Keys / Startup Folder'],
    learningOutcomes: ['Correlating Sysmon Event ID 11 (FileCreate) and Event ID 13 (Registry).']
  },
  {
    id: 'lab-07-unauthorized-api',
    title: 'Lab 07: Unauthorized Cross-Tenant API Enumeration',
    difficulty: 'Intermediate',
    category: 'AppSec & API',
    background: 'API gateway logs show sequential GET requests probing order IDs across `/api/v1/orders/{id}` using a valid Tenant A token.',
    evidence: ['44 sequential order ID requests in 60 seconds', 'Every cross-tenant ID returned HTTP 403 due to `createTenantScopedClient` enforcement', 'Caller IP: 198.51.100.78'],
    timeline: ['11:47:11Z GET /api/v1/orders/ord_1001 -> 403', '11:48:10Z GET /api/v1/orders/ord_1044 -> 403'],
    logs: `11:47:11Z tenant=tenant_a actor=usr_91 GET /api/v1/orders/ord_1001 status=403 reason=TENANT_SCOPE_MISMATCH`,
    objectives: ['Verify whether tenant isolation blocked data leakage', 'Identify authenticated abuse of Tenant A account'],
    classificationOptions: [
      { label: 'True Positive (Blocked Attempt) — Authenticated IDOR Probing (Rate-Limit & Suspend Actor)', correct: true, feedback: 'Correct! Tenant isolation prevented data leakage (403), but the authenticated account actively probed cross-tenant IDs.' },
      { label: 'Ignore — Only 403s occurred', correct: false, feedback: 'An authenticated account probing other tenants indicates malicious intent or compromised API keys.' }
    ],
    findings: 'Prisma tenant scoping prevented cross-tenant exposure; probing account requires suspension/review.',
    defensiveResponse: ['Throttle/suspend `usr_91` API token', 'Audit previous 200 OK responses for that actor'],
    mitreReferences: ['T1190 Exploit Public-Facing Application', 'CWE-639 IDOR'],
    learningOutcomes: ['Understanding how application-level tenant controls pair with SOC monitoring.']
  },
  {
    id: 'lab-08-priv-esc',
    title: 'Lab 08: Privilege Escalation via Role Mutation Attempt',
    difficulty: 'Advanced',
    category: 'IAM & AppSec',
    background: 'An authenticated standard user sent a crafted PATCH request including `{"role": "admin"}` and `{"__proto__": {"isAdmin": true}}` to a profile update endpoint.',
    evidence: ['PATCH /api/profile payload contained disallowed `role` and `__proto__` keys', 'Server Zod strict schema rejected request with HTTP 400', 'Followed by valid request probing `/api/admin/users` (HTTP 401/403)'],
    timeline: ['16:02:10Z PATCH /api/profile status=400 validation=rejected_unknown_key', '16:02:22Z GET /api/admin/users status=403'],
    logs: `16:02:10Z user=usr_442 PATCH /api/profile 400 err="Unrecognized key(s): role, __proto__"`,
    objectives: ['Spot mass-assignment and prototype-pollution probing', 'Verify schema rejection and follow-up admin probing'],
    classificationOptions: [
      { label: 'True Positive (Blocked) — Mass Assignment / Prototype Pollution Probe', correct: true, feedback: 'Correct! Strict Zod validation blocked the escalation attempt, and follow-up /api/admin probing confirms intentional testing.' },
      { label: 'False Positive — Frontend UI Bug', correct: false, feedback: 'Normal frontend forms do not inject `__proto__` and `role` keys.' }
    ],
    findings: 'Strict input schema validation prevented privilege escalation; account requires investigation.',
    defensiveResponse: ['Lock suspicious user account and inspect prior requests', 'Maintain strict DTO allowlists across all PATCH endpoints'],
    mitreReferences: ['T1068 Exploitation for Privilege Escalation'],
    learningOutcomes: ['Correlating HTTP 400 validation rejections with subsequent 403 admin probes.']
  },
  {
    id: 'lab-09-web-ssrf',
    title: 'Lab 09: Web Application SSRF Metadata Probe',
    difficulty: 'Advanced',
    category: 'Web AppSec',
    background: 'A webhook configuration endpoint received a URL pointing to `http://169.254.169.254/latest/meta-data/`.',
    evidence: ['POST /api/webhooks payload url=http://169.254.169.254/latest/meta-data/', 'Application SSRF validator (`zodSecureUrl`) rejected private/metadata IP with HTTP 400'],
    timeline: ['18:12:04Z POST /api/webhooks 400 err="SSRF Protection: restricted address"'],
    logs: `18:12:04Z merchant=m_12 POST /api/webhooks 400 msg="URL targets restricted address 169.254.169.254"`,
    objectives: ['Recognize cloud metadata SSRF probing', 'Confirm validation blocked outbound fetch'],
    classificationOptions: [
      { label: 'True Positive (Blocked) — Cloud Metadata SSRF Attempt', correct: true, feedback: 'Correct! 169.254.169.254 is the cloud instance metadata IP; zodSecureUrl blocked it before any server fetch occurred.' },
      { label: 'Normal Webhook Healthcheck', correct: false, feedback: 'Legitimate merchant webhooks never target link-local metadata IP 169.254.169.254.' }
    ],
    findings: 'SSRF attempt targeting cloud metadata endpoint was blocked at Zod validation layer.',
    defensiveResponse: ['Verify egress firewall blocks 169.254.169.254/32 and require IMDSv2', 'Alert on repeated SSRF validation rejections per tenant'],
    mitreReferences: ['T1190 Exploit Public-Facing Application', 'CWE-918 SSRF'],
    learningOutcomes: ['Identifying SSRF probes in webhook/URL ingestion APIs.']
  },
  {
    id: 'lab-10-file-upload',
    title: 'Lab 10: Suspicious Spoofed File Upload',
    difficulty: 'Beginner',
    category: 'File Upload Security',
    background: 'A candidate portal upload endpoint logged an upload named `resume.pdf.exe` with `Content-Type: image/jpeg` header spoofing.',
    evidence: ['Filename: `resume.pdf.exe`', 'Magic bytes: `4D 5A` (Windows MZ executable) instead of `%PDF` or JPEG `FF D8 FF`', 'Upload rejected with HTTP 400 before touching private bucket'],
    timeline: ['15:40:12Z POST /api/parse-resume rejected_magic_bytes status=400'],
    logs: `15:40:12Z ip=192.0.2.210 POST /api/parse-resume 400 err="Magic-byte mismatch: MZ executable rejected"`,
    objectives: ['Understand why MIME-header checks alone are insufficient', 'Verify magic-byte enforcement stopped the upload'],
    classificationOptions: [
      { label: 'True Positive (Blocked) — Spoofed Executable Upload Attempt', correct: true, feedback: 'Correct! Checking magic bytes prevented a disguised MZ binary from reaching private storage.' },
      { label: 'Benign PDF Parsing Glitch', correct: false, feedback: 'MZ magic bytes (`4D 5A`) belong to Windows executables, not PDFs or JPEGs.' }
    ],
    findings: 'Server-side magic-byte inspection rejected a spoofed executable before storage write.',
    defensiveResponse: ['Keep buckets `public: false`, strip user filenames, and validate magic bytes server-side'],
    mitreReferences: ['T1036 Masquerading', 'CWE-434 Unrestricted Upload'],
    learningOutcomes: ['Why file magic-byte validation is essential alongside MIME allowlists.']
  }
];
