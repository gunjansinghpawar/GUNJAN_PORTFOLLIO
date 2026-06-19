document.addEventListener('DOMContentLoaded', () => {
  
  // Only initialize on mobile screens
  if (window.innerWidth > 1200) return;

  const mobileDock = document.getElementById('mobileDock');
  const dockExplore = document.getElementById('dockExplore');
  const exploreMenu = document.getElementById('mobileExploreMenu');
  const dockItems = document.querySelectorAll('.dock-item');
  let isMenuOpen = false;
  let lastScrollY = window.scrollY;
  let scrollTimeout;

  if (!mobileDock || !dockExplore || !exploreMenu) return;

  // 1. Set Active Link in Dock
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  
  dockItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPath) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Also set active state in explore menu cards
  const exploreCards = document.querySelectorAll('.explore-card');
  exploreCards.forEach(card => {
      const href = card.getAttribute('href');
      if (href === currentPath) {
          card.classList.add('active-page');
      }
  });


  // 2. Smart Scroll Hide/Show for Dock
  window.addEventListener('scroll', () => {

    const currentScrollY = window.scrollY;
    
    // Clear the timeout
    clearTimeout(scrollTimeout);

    // If scrolling down and past 100px, hide dock
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      mobileDock.classList.add('dock-hidden');
    } 
    // If scrolling up, show dock
    else if (currentScrollY < lastScrollY) {
      mobileDock.classList.remove('dock-hidden');
    }

    lastScrollY = currentScrollY;

    // Optional: show dock when scrolling stops for a while
    scrollTimeout = setTimeout(() => {
      mobileDock.classList.remove('dock-hidden');
    }, 1500); // Reappear after 1.5s of no scrolling
    
  }, { passive: true });

  // Handle window resize (destroy/reinit conceptually)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1200 && isMenuOpen) {
      closeMenu();
    }
  });

});
