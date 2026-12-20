document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('github-activity-mount');
  if (!container) return;

  const CACHE_KEY = 'gunjan_gh_public_repos_v1';
  const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

  const VERIFIED_FALLBACK = [
    { name: 'anc-events', description: 'ANC Events — Luxury Destination Weddings & Bespoke Events Website | Bodakdev, Ahmedabad', language: 'TypeScript', updated_at: '2026-10-04', html_url: 'https://github.com/gunjansinghpawar/anc-events', homepage: 'https://anc-events.vercel.app' },
    { name: 'Multi-Tenant-Ecommerce-SaaS', description: 'Enterprise Multi-Tenant Ecommerce SaaS monorepo with PostgreSQL/Prisma, MongoDB, Redis & tenant isolation tests', language: 'TypeScript', updated_at: '2026-08-27', html_url: 'https://github.com/gunjansinghpawar/Multi-Tenant-Ecommerce-SaaS', homepage: null },
    { name: 'medico-ai', description: 'AI-powered conversational health information assistant with Next.js, Genkit, MongoDB & voice support', language: 'TypeScript', updated_at: '2026-05-16', html_url: 'https://github.com/gunjansinghpawar/medico-ai', homepage: 'https://chatbot-alpha-navy-13.vercel.app' },
    { name: 'brainstax', description: 'Enterprise ERP Dashboard built with Next.js, TypeScript, Redux Toolkit & MongoDB', language: 'TypeScript', updated_at: '2025-11-20', html_url: 'https://github.com/gunjansinghpawar/brainstax', homepage: null },
    { name: 'frontend-djtoursandtravels', description: 'Travel booking React + Vite frontend with Redux Toolkit & Formik', language: 'JavaScript', updated_at: '2025-05-08', html_url: 'https://github.com/gunjansinghpawar/frontend-djtoursandtravels', homepage: 'https://frontend-djtoursandtravels.vercel.app' },
    { name: 'backend-djtoursandtravels', description: 'Express + MongoDB travel API with Passport OAuth, Helmet, JWT & rate limiting', language: 'JavaScript', updated_at: '2025-05-08', html_url: 'https://github.com/gunjansinghpawar/backend-djtoursandtravels', homepage: 'https://backend-djtoursandtravels.vercel.app' }
  ];

  const renderRepos = (repos, sourceLabel) => {
    const cleanRepos = repos
      .filter((r) => !r.fork && r.size !== 0)
      .slice(0, 6);

    const listToRender = cleanRepos.length ? cleanRepos : VERIFIED_FALLBACK;

    const cardsHtml = listToRender.map((repo) => {
      const name = window.escapeHtml(repo.name);
      const desc = window.escapeHtml(repo.description || 'Public engineering repository on GitHub.');
      const lang = window.escapeHtml(repo.language || 'Web');
      const updated = window.escapeHtml((repo.updated_at || '').slice(0, 10));
      const repoUrl = window.escapeHtml(repo.html_url);
      const demoHtml = repo.homepage
        ? `<a href="${window.escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Live <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style="margin-left:6px;"></i></a>`
        : '';

      return `
        <article class="glass-card" style="padding:1.5rem; display:flex; flex-direction:column; gap:0.85rem;">
          <div class="flex-between" style="gap:0.5rem; flex-wrap:wrap;">
            <span class="status-pill status-completed">${lang}</span>
            <span style="font-size:0.78rem; color:var(--text-secondary);">Updated ${updated}</span>
          </div>
          <h3 style="font-size:1.1rem; text-transform:none; color:var(--text-primary); word-break:break-word;">${name}</h3>
          <p style="font-size:0.9rem; color:var(--text-secondary); flex:1;">${desc}</p>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:0.25rem;">
            <a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="fa-brands fa-github" aria-hidden="true" style="margin-right:6px;"></i>Repository</a>
            ${demoHtml}
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = `
      <div class="flex-between" style="margin-bottom:1.5rem; gap:1rem; flex-wrap:wrap;">
        <span style="font-size:0.85rem; color:var(--text-secondary);">
          <i class="fa-brands fa-github text-accent" aria-hidden="true" style="margin-right:6px;"></i>
          Showing verified public repositories (${window.escapeHtml(sourceLabel)})
        </span>
        <a href="https://github.com/gunjansinghpawar" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
          View GitHub Profile <i class="fa-solid fa-arrow-right" aria-hidden="true" style="margin-left:6px;"></i>
        </a>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem;">
        ${cardsHtml}
      </div>
    `;
  };

  // Render immediately from cache or verified fallback, then refresh asynchronously if cache expired
  try {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && Array.isArray(cached.repos) && Date.now() - cached.ts < CACHE_TTL_MS) {
        renderRepos(cached.repos, 'Cached Public GitHub Data');
        return;
      }
    }
  } catch (_) {
    // Ignore storage errors
  }

  renderRepos(VERIFIED_FALLBACK, 'Verified Public Snapshot');

  fetch('https://api.github.com/users/gunjansinghpawar/repos?per_page=30&sort=updated', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then((res) => {
      if (!res.ok) throw new Error('GitHub API unavailable or rate-limited');
      return res.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) return;
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: data }));
      } catch (_) {
        // Ignore storage quota errors
      }
      renderRepos(data, 'Live Public GitHub API');
    })
    .catch(() => {
      // Graceful fallback already rendered
    });
});
