window.escapeHtml = function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

// Proactive image loader: ensures above-the-fold and dynamically injected images load cleanly without lazy-stall
window.promotePortfolioImages = function promotePortfolioImages(root = document) {
  const imgs = root.querySelectorAll('img');
  if (!imgs.length) return;

  const warmImage = (img) => {
    if (img.dataset.imgWarm) return;
    img.dataset.imgWarm = '1';
    if (img.getAttribute('loading') === 'lazy') {
      img.setAttribute('loading', 'eager');
    }
    if (!img.getAttribute('decoding')) {
      img.setAttribute('decoding', 'async');
    }
    img.addEventListener('error', () => {
      const fallback = img.getAttribute('data-fallback');
      if (fallback && img.getAttribute('src') !== fallback) {
        img.setAttribute('src', fallback);
      }
    }, { once: true });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          warmImage(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '650px 0px' });

    imgs.forEach((img) => {
      const rect = img.getBoundingClientRect();
      if (rect.top < window.innerHeight + 650 || img.getAttribute('loading') !== 'lazy') {
        warmImage(img);
      } else {
        observer.observe(img);
      }
    });
  } else {
    imgs.forEach(warmImage);
  }
};

// Apply saved theme as early as possible to avoid flash
(function () {
  try {
    const savedTheme = localStorage.getItem('gunjan_portfolio_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  } catch (_) {}
})();

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  // Enforce rel="noopener noreferrer" on all external links
  document.querySelectorAll('a[target="_blank"]').forEach((anchor) => {
    const existingRel = (anchor.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
    if (!existingRel.includes('noopener')) existingRel.push('noopener');
    if (!existingRel.includes('noreferrer')) existingRel.push('noreferrer');
    anchor.setAttribute('rel', existingRel.join(' '));
  });

  // Reading Progress Bar + Back-to-Top Button
  const progressBar = document.createElement('div');
  progressBar.className = 'reading-progress-bar';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  const backToTopBtn = document.createElement('button');
  backToTopBtn.type = 'button';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  backToTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
  document.body.appendChild(backToTopBtn);

  const updateScrollIndicators = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
    if (window.scrollY > 360) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };
  window.addEventListener('scroll', updateScrollIndicators, { passive: true });
  updateScrollIndicators();

  // Theme Toggle Persistence
  const updateThemeIcons = (theme) => {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
      }
      btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    });
  };

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeIcons(currentTheme);

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = active === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('gunjan_portfolio_theme', next); } catch (_) {}
      updateThemeIcons(next);
    });
  });

  // Copyable Code Blocks
  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy-target], .copy-code-btn');
    if (!copyBtn) return;
    const wrap = copyBtn.closest('.code-wrap');
    const target = wrap ? wrap.querySelector('pre, code') : null;
    const text = copyBtn.getAttribute('data-copy-text') || (target ? target.textContent : '');
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        const prev = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = prev; }, 1600);
      }).catch(() => {});
    }
  });

  // Custom Cursor (fine pointer only, disabled for reduced motion)
  const cursor = document.querySelector('.custom-cursor');
  if (cursor && !isCoarsePointer && !prefersReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, summary, .magnetic-wrap, .roadmap-stage, .mitre-tactic-card, .workflow-step-btn')) {
        cursor.classList.add('hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('a, button, summary, .magnetic-wrap, .roadmap-stage, .mitre-tactic-card, .workflow-step-btn')) {
        cursor.classList.remove('hover');
      }
    });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  // Fullscreen Menu Toggle
  const menuBtn = document.querySelector('.menu-btn');
  const fsMenu = document.querySelector('.fs-menu');
  let isMenuOpen = false;

  const setMenuState = (open) => {
    if (!menuBtn || !fsMenu) return;
    isMenuOpen = open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('fs-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (window.__portfolioLenis) {
      if (open) window.__portfolioLenis.stop();
      else window.__portfolioLenis.start();
    }
    if (open) {
      fsMenu.scrollTop = 0;
      fsMenu.classList.add('open');
      menuBtn.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      fsMenu.querySelectorAll('a').forEach((link, index) => {
        link.style.transitionDelay = `${0.02 + Math.min(index, 12) * 0.012}s`;
      });
    } else {
      fsMenu.classList.remove('open');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      fsMenu.querySelectorAll('a').forEach((link) => {
        link.style.transitionDelay = '0s';
      });
    }
  };

  if (menuBtn && fsMenu) {
    menuBtn.addEventListener('click', () => {
      if (window.getComputedStyle(menuBtn).display === 'none') return;
      setMenuState(!isMenuOpen);
    });

    fsMenu.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link) {
        setMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (isMenuOpen && window.innerWidth > 1200) {
        setMenuState(false);
      }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setMenuState(false);
        menuBtn.focus();
      }
    });
  }

  // Grouped Dropdown Menus
  const dropdowns = document.querySelectorAll('.nav-dropdown');
  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const willOpen = !dd.classList.contains('open');
      dropdowns.forEach((other) => {
        other.classList.remove('open');
        const t = other.querySelector('.nav-dropdown-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        dd.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      dropdowns.forEach((dd) => {
        dd.classList.remove('open');
        const t = dd.querySelector('.nav-dropdown-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach((dd) => {
        dd.classList.remove('open');
        const t = dd.querySelector('.nav-dropdown-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Navbar Scroll Effect
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Active Navigation Highlighting
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const normalizedPath = currentPath === 'project-detail.html' ? 'projects.html' : currentPath;
  const navLinks = document.querySelectorAll('.nav-links a, .fs-menu-links a');

  navLinks.forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (href === currentPath || href === normalizedPath) {
      link.classList.add('active');
      const parentDropdown = link.closest('.nav-dropdown');
      if (parentDropdown) {
        const trigger = parentDropdown.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.classList.add('active');
      }
    }
  });

  if (typeof window.promotePortfolioImages === 'function') {
    window.promotePortfolioImages(document);
  }
});
