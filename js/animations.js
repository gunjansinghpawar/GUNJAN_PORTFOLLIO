// GSAP and Lenis Setup with Reduced-Motion Support
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const pageTransition = document.querySelector('.page-transition');

  if (prefersReducedMotion || typeof gsap === 'undefined') {
    if (pageTransition) pageTransition.style.display = 'none';
    document.querySelectorAll('.fade-up').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    document.querySelectorAll('.counter-val').forEach((counter) => {
      const target = counter.getAttribute('data-target');
      if (target) counter.textContent = target;
    });
    return;
  }

  // Initialize Lenis Smooth Scrolling on desktop fine-pointer devices only
  // (keeps native hardware touch scrolling smooth and avoids intercepting mobile overlays)
  if (typeof Lenis !== 'undefined' && isFinePointer && window.innerWidth > 1200) {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true
    });
    window.__portfolioLenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Page Load Transition (fast, non-blocking)
  if (pageTransition) {
    const tl = gsap.timeline({
      onComplete: () => {
        pageTransition.style.display = 'none';
      }
    });

    tl.to('.loader-text span', {
      y: 0,
      duration: 0.45,
      ease: 'power4.out',
      stagger: 0.04
    })
      .to('.loader-text span', {
        y: '-100%',
        duration: 0.45,
        ease: 'power4.in',
        delay: 0.15,
        stagger: 0.04
      })
      .to(pageTransition, {
        y: '-100%',
        duration: 0.65,
        ease: 'power4.inOut'
      }, '-=0.25');
  }

  // Fade Up Animation on Scroll
  document.querySelectorAll('.fade-up').forEach((elem) => {
    gsap.fromTo(
      elem,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: elem,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  // Staggered Cards Animation
  document.querySelectorAll('.stagger-container').forEach((container) => {
    const items = container.children;
    if (!items || !items.length) return;
    gsap.fromTo(
      items,
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 86%',
          once: true
        }
      }
    );
  });

  // Animated Counters
  document.querySelectorAll('.counter-val').forEach((counter) => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (Number.isNaN(target)) return;
    gsap.fromTo(
      counter,
      { innerText: 0 },
      {
        innerText: target,
        duration: 1.5,
        ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 90%',
          once: true
        }
      }
    );
  });

  // Magnetic Buttons (fine-pointer desktop only)
  if (isFinePointer) {
    document.querySelectorAll('.magnetic-wrap').forEach((btn) => {
      const inner = btn.querySelector('.btn') || btn.querySelector('a') || btn;
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(inner, {
          x: x * 0.25,
          y: y * 0.25,
          duration: 0.35,
          ease: 'power2.out'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.3)'
        });
      });
    });
  }

  // Parallax Images
  document.querySelectorAll('.parallax-img').forEach((img) => {
    gsap.to(img, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: img.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  window.addEventListener('load', () => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  });
});
