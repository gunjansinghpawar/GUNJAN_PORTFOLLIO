document.addEventListener('DOMContentLoaded', () => {
  const mobileDock = document.getElementById('mobileDock');
  if (!mobileDock) return;

  const dockItems = mobileDock.querySelectorAll('.dock-item, .dock-explore');
  let lastScrollY = window.scrollY;
  let scrollTimeout;

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const securityPages = new Set([
    'cybersecurity.html',
    'soc-analyst.html',
    'security-projects.html',
    'security-labs.html',
    'threat-intelligence.html',
    'digital-forensics.html',
    'malware-analysis.html',
    'osint.html',
    'security-research.html',
    'application-security.html',
    'security-roadmap.html',
    'soc-dashboard.html',
    'incident-reports.html'
  ]);
  const workPages = new Set(['projects.html', 'project-detail.html', 'system-architecture.html']);

  dockItems.forEach((item) => {
    const href = item.getAttribute('href');
    const isMatch =
      href === currentPath ||
      (workPages.has(currentPath) && href === 'projects.html') ||
      (securityPages.has(currentPath) && href === 'cybersecurity.html');

    if (isMatch) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  window.addEventListener('scroll', () => {
    if (window.innerWidth > 1200) return;

    const currentScrollY = window.scrollY;
    clearTimeout(scrollTimeout);

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      mobileDock.classList.add('dock-hidden');
    } else if (currentScrollY < lastScrollY) {
      mobileDock.classList.remove('dock-hidden');
    }

    lastScrollY = currentScrollY;

    scrollTimeout = setTimeout(() => {
      mobileDock.classList.remove('dock-hidden');
    }, 1500);
  }, { passive: true });
});
