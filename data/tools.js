window.SECURITY_TOOLS = [
  {
    category: 'SIEM and Security Monitoring',
    icon: 'fa-solid fa-magnifying-glass-chart',
    tools: [
      { name: 'Splunk', purpose: 'Log aggregation, SPL search, and alert correlation', useCase: 'Investigating brute-force bursts followed by successful logins across auth logs.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Wazuh', purpose: 'Open-source XDR/SIEM agent monitoring and FIM', useCase: 'Host telemetry collection, SSH auth monitoring, and rule-based alerting in labs.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Elastic Security', purpose: 'SIEM analytics with KQL & detection rules', useCase: 'Querying structured HTTP/JSON application logs and visualizing event timelines.', level: 'Familiar With', badgeClass: 'status-exploring' },
      { name: 'Microsoft Sentinel', purpose: 'Cloud-native SIEM/SOAR with KQL analytics', useCase: 'Reviewing identity sign-in anomalies and workbook alert triage.', level: 'Planned Learning', badgeClass: 'status-planned' }
    ]
  },
  {
    category: 'Network Security',
    icon: 'fa-solid fa-network-wired',
    tools: [
      { name: 'Wireshark', purpose: 'Deep packet inspection and protocol dissection', useCase: 'Inspecting DNS beacons, HTTP headers, and TLS handshake anomalies in PCAPs.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Nmap', purpose: 'Authorized host & service discovery', useCase: 'Auditing open ports and service exposure inside local test environments.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'TCPdump', purpose: 'Lightweight CLI packet capture and BPF filtering', useCase: 'Capturing targeted Linux host traffic during network lab exercises.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Zeek', purpose: 'Network security monitor generating structured logs', useCase: 'Analyzing conn.log, dns.log, and http.log for behavioral patterns.', level: 'Planned Learning', badgeClass: 'status-planned' },
      { name: 'Suricata', purpose: 'Signature-based IDS/IPS engine', useCase: 'Studying Emerging Threats rule syntax and alert correlation.', level: 'Planned Learning', badgeClass: 'status-planned' }
    ]
  },
  {
    category: 'Endpoint and Log Analysis',
    icon: 'fa-solid fa-laptop-code',
    tools: [
      { name: 'Sysmon', purpose: 'Detailed Windows process, network & file telemetry', useCase: 'Tracing Event ID 1 parent-child execution trees (e.g., Word spawning PowerShell).', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Windows Event Viewer', purpose: 'Native Windows Security, System & PowerShell logs', useCase: 'Reviewing Event IDs 4624, 4625, 4688, and 4720 during triage labs.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Linux System Logs', purpose: 'Auth.log, journalctl, syslog & web server logs', useCase: 'Inspecting SSH authentication attempts, sudo usage, and Nginx/Express logs.', level: 'Hands-on Experience', badgeClass: 'status-completed' },
      { name: 'OSQuery', purpose: 'SQL-powered endpoint state inspection', useCase: 'Querying running processes, listening sockets, and scheduled tasks.', level: 'Planned Learning', badgeClass: 'status-planned' }
    ]
  },
  {
    category: 'Application Security',
    icon: 'fa-solid fa-shield-halved',
    tools: [
      { name: 'Burp Suite', purpose: 'HTTP intercepting proxy and web security testing', useCase: 'Testing IDOR boundaries, JWT handling, and input validation on self-built apps.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'OWASP ZAP', purpose: 'Automated & manual web vulnerability scanning', useCase: 'Checking security headers, cookie flags, and common injection surfaces locally.', level: 'Familiar With', badgeClass: 'status-exploring' },
      { name: 'Postman', purpose: 'API request testing and RBAC negative testing', useCase: 'Verifying 401/403 responses across Admin, Merchant, and unauthenticated API calls.', level: 'Hands-on Experience', badgeClass: 'status-completed' },
      { name: 'OWASP Top 10', purpose: 'Standard web application security risk taxonomy', useCase: 'Applying broken access control, XSS, SSRF, and auth protections in codebases.', level: 'Hands-on Experience', badgeClass: 'status-completed' }
    ]
  },
  {
    category: 'Threat Intelligence and OSINT',
    icon: 'fa-solid fa-globe',
    tools: [
      { name: 'VirusTotal', purpose: 'Multi-engine hash, URL & domain reputation lookup', useCase: 'Enriching suspicious file hashes and defanged domains during alert triage.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'AbuseIPDB', purpose: 'Community IP abuse and scanner reputation reports', useCase: 'Checking whether an alerting external IP has prior brute-force/scanner reports.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'AlienVault OTX', purpose: 'Open Threat Exchange IOC pulses and context', useCase: 'Correlating indicators against known campaign pulses.', level: 'Familiar With', badgeClass: 'status-exploring' },
      { name: 'Shodan', purpose: 'Internet-facing asset & service metadata search', useCase: 'Understanding exposed service banners and defensive attack surface auditing.', level: 'Familiar With', badgeClass: 'status-exploring' },
      { name: 'MITRE ATT&CK', purpose: 'Adversary tactics and techniques knowledge base', useCase: 'Standardizing alert categorization and defensive detection mapping.', level: 'Currently Learning', badgeClass: 'status-learning' }
    ]
  },
  {
    category: 'Digital Forensics',
    icon: 'fa-solid fa-hard-drive',
    tools: [
      { name: 'Autopsy', purpose: 'Graphical disk image & file timeline forensics', useCase: 'Artifact extraction and file-system timeline inspection in practice labs.', level: 'Planned Learning', badgeClass: 'status-planned' },
      { name: 'Volatility', purpose: 'Memory dump forensics framework', useCase: 'Analyzing volatile process lists and network sockets from RAM images.', level: 'Planned Learning', badgeClass: 'status-planned' },
      { name: 'FTK Imager', purpose: 'Forensic disk imaging and cryptographic hashing', useCase: 'Creating read-only evidence acquisitions with SHA-256 verification.', level: 'Planned Learning', badgeClass: 'status-planned' },
      { name: 'JADX', purpose: 'Dex-to-Java decompiler for Android APK review', useCase: 'Inspecting suspicious Android app classes, URLs, and logic statically.', level: 'Planned Learning', badgeClass: 'status-planned' },
      { name: 'APKTool', purpose: 'APK resource & AndroidManifest.xml decoding', useCase: 'Reviewing requested permissions, exported receivers, and network security configs.', level: 'Planned Learning', badgeClass: 'status-planned' }
    ]
  },
  {
    category: 'Operating Systems and Automation',
    icon: 'fa-solid fa-terminal',
    tools: [
      { name: 'Kali Linux', purpose: 'Security testing and lab analysis distribution', useCase: 'Running isolated lab tools (Nmap, Wireshark, Burp Suite) during study.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Ubuntu', purpose: 'Server hosting, Docker labs, and log analysis', useCase: 'Deploying web backends, inspecting syslog/auth logs, and configuring firewalls.', level: 'Hands-on Experience', badgeClass: 'status-completed' },
      { name: 'Windows', purpose: 'Primary workstation & Windows telemetry study', useCase: 'Development workflows plus Event Viewer / Sysmon log analysis.', level: 'Hands-on Experience', badgeClass: 'status-completed' },
      { name: 'Python', purpose: 'Security scripting, log parsing & automation', useCase: 'Writing log parsers, IOC defangers, and planned Sentinel X honeypot collector.', level: 'Currently Learning', badgeClass: 'status-learning' },
      { name: 'Bash', purpose: 'Unix shell pipelines (`grep`, `awk`, `jq`)', useCase: 'Filtering raw log files and automating build/audit checks.', level: 'Familiar With', badgeClass: 'status-exploring' },
      { name: 'PowerShell', purpose: 'Windows administration & forensic triage queries', useCase: 'Inspecting Windows event logs, hashes (`Get-FileHash`), and process state.', level: 'Familiar With', badgeClass: 'status-exploring' }
    ]
  }
];
