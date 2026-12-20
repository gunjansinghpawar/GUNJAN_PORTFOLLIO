window.SOC_SIMULATION_DATA = {
  disclaimer: 'Educational SOC Simulation — Demonstration Data. All events, alerts, organizations, and RFC 5737 / RFC 1918 network indicators are synthetic for educational triage practice.',
  kpis: {
    eventsPerMin: '148 (Sim)',
    meanTriageTarget: '8m 30s'
  },
  alertCategories: [
    { name: 'Authentication / Identity', count: 3, pct: 85, color: '#f87171' },
    { name: 'API / AppSec Anomaly', count: 2, pct: 68, color: '#fbbf24' },
    { name: 'DNS / Network Beacon', count: 1, pct: 45, color: '#38bdf8' },
    { name: 'Endpoint / PowerShell', count: 1, pct: 45, color: '#a78bfa' },
    { name: 'Vulnerability / Noise', count: 1, pct: 35, color: '#94a3b8' }
  ],
  authMetrics: [
    { label: '08:00 UTC', success: 42, failed: 4 },
    { label: '10:00 UTC', success: 58, failed: 7 },
    { label: '12:00 UTC', success: 61, failed: 38 },
    { label: '14:00 UTC', success: 49, failed: 12 },
    { label: '16:00 UTC', success: 53, failed: 5 }
  ],
  iocDirectory: {
    '203.0.113.45': { type: 'IPv4 (RFC 5737 TEST-NET-3)', reputation: 'Synthetic High-Risk Brute-Force / Token Replay Demo', asn: 'AS64496 (Documentation ASN)', tags: ['Brute Force', 'Credential Stuffing Sim'] },
    '198.51.100.78': { type: 'IPv4 (RFC 5737 TEST-NET-2)', reputation: 'Synthetic API Enumeration / IDOR Probe Demo', asn: 'AS64497 (Documentation ASN)', tags: ['IDOR Probe', 'API Enumeration'] },
    '192.0.2.114': { type: 'IPv4 (RFC 5737 TEST-NET-1)', reputation: 'Synthetic Automated Scanner Noise', asn: 'AS64498 (Documentation ASN)', tags: ['Port/Path Scan', 'Low Priority'] },
    '172.16.8.42': { type: 'IPv4 (RFC 1918 Private Lab)', reputation: 'Internal Lab Workstation (workstation-lab-04)', asn: 'Internal VLAN-20', tags: ['DNS Beacon Source'] },
    'auth-sync-portal.example.invalid': { type: 'Domain (.invalid RFC 2606)', reputation: 'Synthetic Lookalike C2 / Phishing Domain', asn: 'N/A (Reserved TLD)', tags: ['Lookalike', 'Periodic DNS'] }
  },
  incidents: [
    {
      id: 'SIM-2026-041',
      timestamp: '2026-12-18 04:14:09 UTC',
      timeframe: '24h',
      title: 'Repeated Failed Logins Followed by Success on Admin Portal',
      category: 'Authentication',
      severity: 'Critical',
      status: 'New',
      sourceIp: '203.0.113.45',
      targetAsset: 'app-auth-gw (10.20.4.18)',
      mitreTactic: 'Credential Access',
      mitreTechnique: 'T1110.001 Password Guessing / T1078 Valid Accounts',
      detectionRule: `title: Brute Force Followed by Successful Login (Educational)\nlogsource:\n  category: authentication\ndetection:\n  selection_fail:\n    event.outcome: failure\n  selection_ok:\n    event.outcome: success\n  condition: count(selection_fail) >= 15 within 5m followed by selection_ok by source.ip`,
      evidenceLogs: [
        '04:10:02 UTC | src=203.0.113.45 | POST /api/auth/login | status=401 | user=ops_admin',
        '04:12:44 UTC | src=203.0.113.45 | POST /api/auth/login | status=401 | user=ops_admin (x24)',
        '04:14:09 UTC | src=203.0.113.45 | POST /api/auth/login | status=200 | mfa=bypassed_legacy_token'
      ],
      notes: 'Simulated credential guessing burst from RFC 5737 TEST-NET-3 IP 203.0.113.45 culminating in HTTP 200. Requires session revocation and MFA enforcement.',
      quizQuestion: 'Based on 24 rapid 401 failures followed by a 200 OK from 203.0.113.45, what is the justified classification?',
      quizOptions: [
        { label: 'True Positive — Likely Credential Compromise / Escalate & Revoke Session', correct: true, feedback: 'Correct! High-velocity failures followed by success from the same external IP indicate probable credential compromise.' },
        { label: 'False Positive — Normal User Typo', correct: false, feedback: '24+ automated failures in under 4 minutes followed by login is inconsistent with a human typo.' }
      ]
    },
    {
      id: 'SIM-2026-042',
      timestamp: '2026-12-18 03:48:32 UTC',
      timeframe: '24h',
      title: 'Cross-Tenant Parameter Enumeration Attempt on /api/v1/orders',
      category: 'AppSec',
      severity: 'High',
      status: 'Investigating',
      sourceIp: '198.51.100.78',
      targetAsset: 'storefront-api (10.20.4.22)',
      mitreTactic: 'Initial Access',
      mitreTechnique: 'T1190 Exploit Public-Facing Application (IDOR Probe)',
      detectionRule: `title: Sequential Tenant/Order ID Enumeration (Educational)\ndetection:\n  selection:\n    http.request.method: GET\n    url.path|contains: '/api/v1/orders/'\n    http.response.status_code: [403, 404]\n  condition: selection | count(distinct url.path) > 30 in 2m by source.ip`,
      evidenceLogs: [
        '03:47:11 UTC | src=198.51.100.78 | GET /api/v1/orders/ord_1001 | status=403 | tenant=tenant_a',
        '03:48:32 UTC | src=198.51.100.78 | GET /api/v1/orders/ord_1044 | status=403 | tenant_isolation_enforced'
      ],
      notes: 'Simulated IDOR probing blocked by tenant-isolation guard (HTTP 403).',
      quizQuestion: 'All 44 probing requests returned HTTP 403 because tenant isolation enforced scoping. How should you classify this?',
      quizOptions: [
        { label: 'True Positive (Blocked Attempt) — Rate-Limit IP & Document Recon', correct: true, feedback: 'Correct! Automated cross-tenant ID enumeration is a confirmed unauthorized probe worth blocking and documenting.' },
        { label: 'Data Breach Confirmed', correct: false, feedback: 'Zero 200 OK responses occurred; tenant scoping blocked data exposure.' }
      ]
    },
    {
      id: 'SIM-2026-043',
      timestamp: '2026-12-18 02:22:15 UTC',
      timeframe: '24h',
      title: 'Periodic DNS Queries to Newly Observed Lookalike Domain',
      category: 'Network',
      severity: 'High',
      status: 'Escalated',
      sourceIp: '172.16.8.42',
      targetAsset: 'workstation-lab-04 (172.16.8.42)',
      mitreTactic: 'Command and Control',
      mitreTechnique: 'T1071.004 Application Layer Protocol: DNS',
      detectionRule: `title: Periodic DNS Query to Lookalike Domain (Educational)\ndetection:\n  selection:\n    event.category: dns\n    dns.question.name|endswith: '.example.invalid'\n  condition: regular_interval(60s)`,
      evidenceLogs: [
        '02:20:15 UTC | src=172.16.8.42 | DNS A auth-sync-portal[.]example.invalid | NXDOMAIN',
        '02:21:15 UTC | src=172.16.8.42 | DNS A auth-sync-portal[.]example.invalid | NXDOMAIN',
        '02:22:15 UTC | src=172.16.8.42 | DNS A auth-sync-portal[.]example.invalid | NXDOMAIN'
      ],
      notes: 'Synthetic workstation beaconing pattern at exact 60-second intervals toward a documentation-safe `.invalid` lookalike domain.',
      quizQuestion: 'What makes these DNS queries suspicious during SOC triage?',
      quizOptions: [
        { label: 'Fixed 60s periodicity + lookalike domain naming', correct: true, feedback: 'Correct! Machine-regular intervals combined with brand-lookalike strings are classic beaconing signs.' },
        { label: 'Normal browser favicon lookup', correct: false, feedback: 'Browser lookups do not fire at strict 60-second intervals.' }
      ]
    },
    {
      id: 'SIM-2026-044',
      timestamp: '2026-12-17 21:05:40 UTC',
      timeframe: '7d',
      title: 'Encoded PowerShell Child Process Spawned by Office Document',
      category: 'Endpoint',
      severity: 'Medium',
      status: 'Investigating',
      sourceIp: '10.20.9.15',
      targetAsset: 'hr-laptop-sim (10.20.9.15)',
      mitreTactic: 'Execution',
      mitreTechnique: 'T1059.001 PowerShell',
      detectionRule: `title: Office Application Spawning Encoded PowerShell (Educational)\ndetection:\n  selection:\n    process.parent.name: ['WINWORD.EXE', 'EXCEL.EXE']\n    process.name: 'powershell.exe'\n    process.command_line|contains: '-EncodedCommand'`,
      evidenceLogs: [
        '21:05:38 UTC | Sysmon EventID 1 | Parent: WINWORD.EXE | Child: powershell.exe -NoP -W Hidden -EncodedCommand ...'
      ],
      notes: 'Simulated Sysmon Event ID 1 process creation alert for endpoint triage.',
      quizQuestion: 'Which log source provides parent-child process command-line visibility on Windows endpoints?',
      quizOptions: [
        { label: 'Sysmon Event ID 1 / Windows Event 4688 (with command-line auditing)', correct: true, feedback: 'Correct! Sysmon Event ID 1 and Event 4688 capture process creation and command-line arguments.' },
        { label: 'DHCP Lease Log', correct: false, feedback: 'DHCP logs track IP leases, not endpoint process trees.' }
      ]
    },
    {
      id: 'SIM-2026-045',
      timestamp: '2026-12-17 18:30:10 UTC',
      timeframe: '7d',
      title: 'Automated Vulnerability Scanner User-Agent Sweep',
      category: 'AppSec',
      severity: 'Low',
      status: 'Resolved',
      sourceIp: '192.0.2.114',
      targetAsset: 'portfolio-edge (10.20.1.10)',
      mitreTactic: 'Discovery',
      mitreTechnique: 'T1595.002 Vulnerability Scanning',
      detectionRule: `title: Known Scanner Path Probing (/.env, /wp-login.php)\ndetection:\n  selection:\n    url.path: ['/.env', '/wp-login.php', '/.git/config']\n    http.response.status_code: 404`,
      evidenceLogs: [
        '18:30:08 UTC | src=192.0.2.114 | GET /.env | status=404',
        '18:30:09 UTC | src=192.0.2.114 | GET /.git/config | status=404'
      ],
      notes: 'Routine internet background noise probing for `.env` and `.git/config`. Returned 404 on all probes; resolved.',
      quizQuestion: 'All probed sensitive paths returned 404 on a static site. What is the appropriate resolution?',
      quizOptions: [
        { label: 'Close as Resolved / Blocked Background Noise', correct: true, feedback: 'Correct! Automated internet scanning returning 404 on non-existent files is normal noise.' },
        { label: 'Trigger Full Incident Escalation', correct: false, feedback: '404 responses on a static portfolio do not warrant emergency escalation.' }
      ]
    },
    {
      id: 'SIM-2026-046',
      timestamp: '2026-12-17 15:12:00 UTC',
      timeframe: '7d',
      title: 'Scheduled Backup Service Activity Verified Inside Maintenance Window',
      category: 'Authentication',
      severity: 'Informational',
      status: 'False Positive',
      sourceIp: '10.20.2.5',
      targetAsset: 'backup-svc (10.20.2.5)',
      mitreTactic: 'Impact',
      mitreTechnique: 'Authorized Maintenance Verification (False Positive)',
      detectionRule: `title: Off-Hours Service Account Activity\ndetection:\n  selection:\n    user.name|startswith: 'svc_'\n    event.action: 'db_snapshot'`,
      evidenceLogs: [
        '15:12:00 UTC | src=10.20.2.5 | svc_backup | action=db_snapshot | change_ticket=CHG-109'
      ],
      notes: 'Verified against documented maintenance ticket CHG-109. Marked False Positive / Authorized Activity.',
      quizQuestion: 'How do SOC analysts confirm a service account alert is benign?',
      quizOptions: [
        { label: 'Cross-check source host, change ticket / maintenance window, and expected schedule', correct: true, feedback: 'Correct! Correlating against change management tickets validates authorized activity.' },
        { label: 'Delete the alert rule permanently', correct: false, feedback: 'Tune a scoped allowlist rather than deleting visibility completely.' }
      ]
    }
  ]
};
