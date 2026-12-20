(function () {
  const SEARCH_INDEX = [
    { title: 'Home', type: 'Page', url: 'index.html', tags: 'full-stack cybersecurity soc portfolio hero' },
    { title: 'About Gunjan Singh Pawar', type: 'Page', url: 'about.html', tags: 'biography mca bca phd cybersecurity' },
    { title: 'Engineering Projects', type: 'Page', url: 'projects.html', tags: 'saas erp crm ai fullstack comparison' },
    { title: 'CommerceX — Multi-Tenant Ecommerce SaaS', type: 'Project', url: 'project-detail.html?id=commercex', tags: 'nextjs prisma postgresql mongodb redis turbporepo tenant isolation' },
    { title: 'Trusted HR Consultancy — Recruitment CRM', type: 'Project', url: 'project-detail.html?id=trusted-hr', tags: 'supabase swr nodemailer redis firebase hr recruitment' },
    { title: 'Brainstax — Enterprise ERP Dashboard', type: 'Project', url: 'project-detail.html?id=brainstax', tags: 'erp redux toolkit mongodb jwt cors rbac' },
    { title: 'Medico AI — Conversational Health Assistant', type: 'Project', url: 'project-detail.html?id=medico-ai', tags: 'genkit google genai health safety encrypted chat' },
    { title: 'Eventlo — Event Management Platform', type: 'Project', url: 'project-detail.html?id=eventlo', tags: 'postgresql prisma socketio organization rbac subscription limits' },
    { title: 'NETSHIELD X — Network Privacy & VPN Security Lab', type: 'Cybersecurity Project', url: 'project-detail.html?id=netshield-x', tags: 'python pyside6 wireguard openvpn curve25519 x25519 proxy dns ipv6 webrtc tls pytest' },
    { title: 'Hommies — Property Platform', type: 'Project', url: 'project-detail.html?id=hommies', tags: 'real estate react nodejs express' },
    { title: 'DJ Tours & Travels', type: 'Project', url: 'project-detail.html?id=dj-tours', tags: 'mern passport oauth helmet rate limit' },
    { title: 'ANC Events', type: 'Project', url: 'project-detail.html?id=anc-events', tags: 'nextjs tailwind seo json-ld' },
    { title: 'Clippet AI', type: 'Project', url: 'project-detail.html?id=clippet-ai', tags: 'nextjs sanity cms services marketplace' },
    { title: 'ApnaWebX', type: 'Project', url: 'project-detail.html?id=apnawebx', tags: 'agency frontend engineering' },
    { title: 'Tri Academy', type: 'Project', url: 'project-detail.html?id=tri-academy', tags: 'nextjs sanity education cms' },
    { title: 'Bill System', type: 'Project', url: 'project-detail.html?id=bill-system', tags: 'invoice pdf jspdf puppeteer mongodb' },
    { title: 'Drona HQ', type: 'Project', url: 'project-detail.html?id=drona-hq', tags: 'react frontend vercel' },
    { title: 'Technical Skills Matrix', type: 'Page', url: 'skills.html', tags: 'searchable filterable competency matrix evidence' },
    { title: 'Experience', type: 'Page', url: 'experience.html', tags: 'codnestx apnawebx codage habitation timeline' },
    { title: 'Education', type: 'Page', url: 'education.html', tags: 'mca ssgit gtu bca svgu 7.35' },
    { title: 'Certifications', type: 'Page', url: 'certifications.html', tags: 'mern react nodejs git credentials' },
    { title: 'Services', type: 'Page', url: 'services.html', tags: 'fullstack backend architecture appsec' },
    { title: 'System Architecture Blueprints', type: 'Engineering', url: 'system-architecture.html', tags: 'polyglot persistence diagrams commercex eventlo' },
    { title: 'Application Security & Secure SDLC', type: 'Security', url: 'application-security.html', tags: 'owasp burp suite zap postman xss ssrf idor' },
    { title: 'Cybersecurity Overview', type: 'Security', url: 'cybersecurity.html', tags: 'fundamentals iam cloud endpoint network sdlc' },
    { title: 'SOC Analyst Portfolio', type: 'Security', url: 'soc-analyst.html', tags: 'triage lifecycle mitre attack nist kill chain zero trust' },
    { title: 'Interactive SOC Dashboard Demo', type: 'Simulation', url: 'soc-dashboard.html', tags: 'siem alerts severity classification export json reset' },
    { title: 'Interactive Security Investigation Labs', type: 'Simulation', url: 'security-labs.html', tags: '10 labs brute force phishing powershell api upload' },
    { title: 'Security Projects & Planned Labs', type: 'Security', url: 'security-projects.html', tags: 'sentinel x honeypot android apk forensics' },
    { title: 'Threat Intelligence & IOC Enrichment', type: 'Security', url: 'threat-intelligence.html', tags: 'virustotal abuseipdb otx shodan tlp ioc defang' },
    { title: 'Digital Forensics', type: 'Security', url: 'digital-forensics.html', tags: 'autopsy volatility ftk imager chain of custody sha256' },
    { title: 'Malware Analysis & Android APK Forensics', type: 'Security', url: 'malware-analysis.html', tags: 'jadx apktool manifest permissions static triage' },
    { title: 'OSINT Investigations & 30 Days of OSINT', type: 'Security', url: 'osint.html', tags: 'osint rdap dns crt.sh 30 days series' },
    { title: 'Cybersecurity Research & Knowledge Hub', type: 'Security', url: 'security-research.html', tags: 'writeups owasp mitre studies notes' },
    { title: 'Cybersecurity & PhD Roadmap', type: 'Security', url: 'security-roadmap.html', tags: 'soc l1 detection engineering phd cybersecurity' },
    { title: 'Incident Reports & Templates', type: 'Security', url: 'incident-reports.html', tags: 'sanitized report markdown json export' },
    { title: 'Technical Blog', type: 'Resources', url: 'blog.html', tags: 'articles software engineering security tutorials' },
    { title: 'Technical Documentation', type: 'Resources', url: 'technical-documentation.html', tags: 'api patterns schemas copyable examples' },
    { title: 'Resume / CV', type: 'Resources', url: 'resume.html', tags: 'pdf download cv' },
    { title: 'Contact', type: 'Page', url: 'contact.html', tags: 'email ahmedabad formsubmit' }
  ];

  function buildIndex() {
    const dynamic = [...SEARCH_INDEX];
    if (Array.isArray(window.PORTFOLIO_ARTICLES)) {
      window.PORTFOLIO_ARTICLES.forEach((a) => {
        dynamic.push({
          title: a.title,
          type: `Article (${a.category})`,
          url: `blog.html?article=${encodeURIComponent(a.id)}`,
          tags: (a.tags || []).join(' ')
        });
      });
    }
    return dynamic;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const backdrop = document.createElement('div');
    backdrop.className = 'cmd-palette-backdrop';
    backdrop.id = 'cmd-palette';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Global Portfolio Search');

    backdrop.innerHTML = `
      <div class="cmd-palette-box">
        <div class="cmd-palette-head">
          <i class="fa-solid fa-magnifying-glass" style="color:var(--cyber-cyan);" aria-hidden="true"></i>
          <input type="search" id="cmd-input" class="cmd-palette-input" placeholder="Search pages, projects, skills, labs, OSINT, or docs..." aria-label="Search portfolio">
          <button type="button" id="cmd-close" class="btn btn-outline btn-sm" style="padding:0.3rem 0.7rem;">Esc</button>
        </div>
        <div id="cmd-results" class="cmd-results"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = document.getElementById('cmd-input');
    const resultsEl = document.getElementById('cmd-results');
    const closeBtn = document.getElementById('cmd-close');

    const renderResults = (query) => {
      const q = (query || '').trim().toLowerCase();
      const idx = buildIndex();
      const matched = q
        ? idx.filter((item) =>
            item.title.toLowerCase().includes(q) ||
            item.type.toLowerCase().includes(q) ||
            item.tags.toLowerCase().includes(q)
          )
        : idx.slice(0, 12);

      if (!matched.length) {
        resultsEl.innerHTML = `<p style="padding:1.25rem; color:var(--text-secondary); text-align:center;">No matching results found for "${window.escapeHtml(query)}".</p>`;
        return;
      }

      resultsEl.innerHTML = matched.slice(0, 14).map((item) => `
        <a href="${window.escapeHtml(item.url)}" class="cmd-result-item">
          <span>${window.escapeHtml(item.title)}</span>
          <span class="status-pill status-private" style="font-size:0.68rem;">${window.escapeHtml(item.type)}</span>
        </a>
      `).join('');
    };

    const openPalette = () => {
      backdrop.classList.add('open');
      renderResults(input.value);
      setTimeout(() => input.focus(), 20);
    };

    const closePalette = () => {
      backdrop.classList.remove('open');
    };

    window.openCommandPalette = openPalette;

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('open')) closePalette();
        else openPalette();
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closePalette();
      }
    });

    input.addEventListener('input', () => renderResults(input.value));
    closeBtn.addEventListener('click', closePalette);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePalette();
    });

    document.querySelectorAll('[data-open-search]').forEach((btn) => {
      btn.addEventListener('click', openPalette);
    });
  });
})();
