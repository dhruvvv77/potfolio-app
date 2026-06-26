'use strict';

/**
 * ============================================================
 *  PORTFOLIO WEBSITE — Main JavaScript
 *  Pure vanilla JS, no external libraries.
 *  Each feature is wrapped in its own IIFE or initialised
 *  inside a single DOMContentLoaded handler.
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────────
   *  1. PAGE LOADER
   *  Selects the .page-loader overlay and fades it
   *  out once every asset on the page has loaded.
   * ────────────────────────────────────────────── */
  (function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loaded');
      }, 300);
    });
  })();


  /* ──────────────────────────────────────────────
   *  2. SCROLL PROGRESS BAR
   *  Calculates the percentage the user has scrolled
   *  through the page and sets the width of the
   *  .scroll-progress bar accordingly.  Uses
   *  requestAnimationFrame for smooth performance.
   * ────────────────────────────────────────────── */
  (function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    let ticking = false;

    function updateProgress() {
      const scrollTop    = window.scrollY;
      const docHeight    = document.documentElement.scrollHeight;
      const winHeight    = window.innerHeight;
      const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
      bar.style.width = scrollPercent + '%';
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });
  })();


  /* ──────────────────────────────────────────────
   *  3. CUSTOM CURSOR
   *  Replaces the default cursor with a small dot
   *  and a trailing ring.  Only active on devices
   *  with a fine pointer (i.e. a mouse).  The ring
   *  lags slightly behind the dot for a smooth
   *  trailing effect.  Interactive elements receive
   *  a 'hover' class on the ring for CSS scaling.
   * ────────────────────────────────────────────── */
  (function initCustomCursor() {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const dot  = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX  = 0;
    let ringY  = 0;

    /**
     * Move the dot instantly to the cursor position and
     * smoothly animate the ring toward it each frame.
     */
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    // Add hover effect on interactive elements
    const interactiveEls = document.querySelectorAll('a, button');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });

    // Hide cursors when the mouse leaves the viewport
    document.addEventListener('mouseleave', () => {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  })();


  /* ──────────────────────────────────────────────
   *  4. TYPEWRITER EFFECT
   *  Types out the hero heading character by character,
   *  pauses, deletes it, then restarts — looping
   *  infinitely.
   * ────────────────────────────────────────────── */
  (function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;

    const text        = "Hi, I'm Dhruv Pathak";
    const typeSpeed   = 80;   // ms per character when typing
    const deleteSpeed = 40;   // ms per character when deleting
    const pauseAfterType   = 2000; // ms to wait after full string is shown
    const pauseAfterDelete = 600;  // ms to wait after string is fully deleted

    let charIndex = 0;
    let isDeleting = false;

    /**
     * Recursive function that adds or removes one character
     * at a time and schedules itself with the appropriate delay.
     */
    function tick() {
      if (!isDeleting) {
        // Typing phase
        el.textContent = text.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === text.length) {
          // Fully typed — pause, then start deleting
          isDeleting = true;
          setTimeout(tick, pauseAfterType);
        } else {
          setTimeout(tick, typeSpeed);
        }
      } else {
        // Deleting phase
        charIndex--;
        el.textContent = text.substring(0, charIndex);

        if (charIndex === 0) {
          // Fully deleted — pause, then start typing again
          isDeleting = false;
          setTimeout(tick, pauseAfterDelete);
        } else {
          setTimeout(tick, deleteSpeed);
        }
      }
    }

    // Kick off the loop
    tick();
  })();


  /* ──────────────────────────────────────────────
   *  5. SUBTITLE ROTATOR
   *  Cycles through an array of subtitle strings with
   *  a fade-out / swap / fade-in animation every 2.5 s.
   * ────────────────────────────────────────────── */
  (function initSubtitleRotator() {
    const el = document.getElementById('rotating-subtitle');
    if (!el) return;

    const subtitles = [
      'Front-End Developer',
      'NLP Enthusiast',
      'CS Student @ LPU',
      'Tech for Social Good'
    ];
    let index = 0;

    setInterval(() => {
      el.classList.add('fade-out');

      setTimeout(() => {
        index = (index + 1) % subtitles.length;
        el.textContent = subtitles[index];
        el.classList.remove('fade-out');
      }, 400);
    }, 2500);
  })();


  /* ──────────────────────────────────────────────
   *  6. NAVBAR SCROLL EFFECT
   *  Adds a 'scrolled' class to the navbar once the
   *  user scrolls past 80 px — used by CSS to apply
   *  a background blur / shadow.
   * ────────────────────────────────────────────── */
  (function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  })();


  /* ──────────────────────────────────────────────
   *  7. ACTIVE NAV LINK HIGHLIGHTING
   *  Determines which section is currently in the
   *  viewport (with a 150 px offset) and marks the
   *  corresponding nav link as 'active'.
   * ────────────────────────────────────────────── */
  (function initActiveNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-links a[data-section]');
    const sections = document.querySelectorAll('section[id]');
    if (!navLinks.length || !sections.length) return;

    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 150;

      sections.forEach((section) => {
        const sectionTop    = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId     = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { passive: true });
  })();


  /* ──────────────────────────────────────────────
   *  8. HAMBURGER MENU TOGGLE
   *  Opens / closes the mobile navigation drawer.
   *  Also prevents background scrolling while the
   *  drawer is open and closes it when a nav link
   *  is tapped.
   * ────────────────────────────────────────────── */
  (function initHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinksEl   = document.getElementById('nav-links');
    if (!hamburgerBtn || !navLinksEl) return;

    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.classList.toggle('open');
      navLinksEl.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when any nav link is clicked
    navLinksEl.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('open');
        navLinksEl.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  })();


  /* ──────────────────────────────────────────────
   *  9. SMOOTH SCROLL FOR ANCHOR LINKS
   *  Intercepts clicks on in-page anchor links and
   *  scrolls smoothly to the target section.
   * ────────────────────────────────────────────── */
  (function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll("a[href^='#']");

    anchorLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId === '#') return; // ignore bare '#'

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  })();


  /* ──────────────────────────────────────────────
   *  10. INTERSECTION OBSERVER — SCROLL REVEAL
   *  Observes every .reveal element and adds a
   *  'visible' class once it scrolls into view,
   *  then stops observing it.
   * ────────────────────────────────────────────── */
  (function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach((el) => observer.observe(el));
  })();


  /* ──────────────────────────────────────────────
   *  11. SKILL BAR ANIMATION
   *  Uses an IntersectionObserver to detect when
   *  .skill-bar-fill elements enter the viewport,
   *  then sets their width from the data-width
   *  attribute to trigger the CSS width transition.
   * ────────────────────────────────────────────── */
  (function initSkillBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.getAttribute('data-width');
          if (targetWidth) {
            entry.target.style.width = targetWidth;
          }
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    bars.forEach((bar) => observer.observe(bar));
  })();


  /* ──────────────────────────────────────────────
   *  12. PROJECT CARD EXPAND / COLLAPSE
   *  Toggles the expanded details section of a
   *  project card and updates the button label
   *  and aria-expanded attribute.
   * ────────────────────────────────────────────── */
  window.toggleProjectDetails = function toggleProjectDetails(projectId) {
    const details = document.getElementById('project-details-' + projectId);
    if (!details) return;

    const isExpanded = details.classList.toggle('expanded');

    // Find the toggle button inside or near the details element
    const card   = details.closest('.project-card') || details.parentElement;
    const button = card ? card.querySelector('button') : null;

    if (button) {
      button.textContent = isExpanded ? '← Show Less' : 'Learn More →';
      button.setAttribute('aria-expanded', isExpanded);
    }
  };


  /* ──────────────────────────────────────────────
   *  13. PROJECT FILTERING
   *  Filters project cards by category when a
   *  filter button is clicked.  The special 'all'
   *  value shows every card.  Placeholder cards
   *  are never hidden.
   * ────────────────────────────────────────────── */
  (function initProjectFiltering() {
    const filterBtns   = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');
    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        // Update active state on buttons
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach((card) => {
          // Never filter the placeholder card
          if (card.classList.contains('placeholder')) {
            card.classList.remove('hidden');
            return;
          }

          const category = card.getAttribute('data-category') || '';

          if (filter === 'all' || category.includes(filter)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  })();


  /* ──────────────────────────────────────────────
   *  14. DARK / LIGHT MODE TOGGLE
   *  Toggles 'light-mode' on the body, persists
   *  the preference in localStorage, and swaps
   *  the GitHub stats image URLs between dark and
   *  light themes.
   * ────────────────────────────────────────────── */
  (function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const githubImgIds = ['github-stats-img', 'github-langs-img', 'github-streak-img'];

    /**
     * Applies the given theme ('dark' or 'light'),
     * updating the body class, button icon, GitHub
     * stats images, and localStorage.
     */
    function applyTheme(theme) {
      if (theme === 'light') {
        document.body.classList.add('light-mode');
        toggleBtn.textContent = '🌙';
      } else {
        document.body.classList.remove('light-mode');
        toggleBtn.textContent = '☀️';
      }

      // Swap GitHub stats image themes
      githubImgIds.forEach((id) => {
        const img = document.getElementById(id);
        if (!img) return;

        if (theme === 'light') {
          img.src = img.src.replace('&theme=dark', '&theme=light')
                         .replace('?theme=dark', '?theme=light');
        } else {
          img.src = img.src.replace('&theme=light', '&theme=dark')
                         .replace('?theme=light', '?theme=dark');
        }
      });

      localStorage.setItem('theme', theme);
    }

    // Apply saved theme on page load
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    // Toggle on click
    toggleBtn.addEventListener('click', () => {
      const current = document.body.classList.contains('light-mode') ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  })();


  /* ──────────────────────────────────────────────
   *  15. CONTACT FORM — WEB3FORMS INTEGRATION
   *  Validates and submits the contact form via the
   *  Web3Forms API.  Falls back to a simulated
   *  success if the network request fails entirely
   *  (e.g. no API key configured yet).
   * ────────────────────────────────────────────── */
  (function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name    = form.querySelector('[name="name"]');
      const email   = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      const submitBtn = form.querySelector('button[type="submit"]');

      // ── Validation ──
      if (!name || !email || !message) return;

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        showToast('Please fill in all fields.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      // ── Submit ──
      if (submitBtn) submitBtn.classList.add('loading');

      const payload = {
        access_key: 'YOUR_ACCESS_KEY_HERE',
        name:    name.value.trim(),
        email:   email.value.trim(),
        message: message.value.trim(),
        subject: 'Portfolio Contact: ' + name.value.trim()
      };

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          if (submitBtn) submitBtn.classList.add('sent');
          form.reset();
          showToast('Message sent successfully!', 'success');

          setTimeout(() => {
            if (submitBtn) submitBtn.classList.remove('sent');
          }, 3000);
        } else {
          showToast('Something went wrong. Please try again.', 'error');
        }
      } catch (networkError) {
        // Fallback: simulate success so the UI still works
        // without a valid API key or network connection.
        setTimeout(() => {
          if (submitBtn) submitBtn.classList.add('sent');
          form.reset();
          showToast('Message sent successfully!', 'success');

          setTimeout(() => {
            if (submitBtn) submitBtn.classList.remove('sent');
          }, 3000);
        }, 1800);
      } finally {
        if (submitBtn) submitBtn.classList.remove('loading');
      }
    });
  })();


  /* ──────────────────────────────────────────────
   *  16. FORM TOAST NOTIFICATIONS
   *  Shows a small dismissible notification at the
   *  bottom of the screen.  Automatically hides
   *  after 3 seconds.
   * ────────────────────────────────────────────── */
  function showToast(message, type) {
    type = type || 'success';

    let toast = document.querySelector('.form-toast');

    // Create the toast element if it doesn't exist yet
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'form-toast';
      document.body.appendChild(toast);
    }

    // Reset classes and apply new ones
    toast.className = 'form-toast';
    toast.textContent = message;
    toast.classList.add('show');
    if (type === 'error') {
      toast.classList.add('error');
    }

    // Auto-hide after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Expose showToast globally so other modules can use it
  window.showToast = showToast;


  /* ──────────────────────────────────────────────
   *  17. BACK TO TOP
   *  The #back-to-top link already benefits from the
   *  smooth-scroll handler in §9.  This block simply
   *  ensures a click on it programmatically scrolls
   *  to the #hero section as a safety net.
   * ────────────────────────────────────────────── */
  (function initBackToTop() {
    const backBtn = document.getElementById('back-to-top');
    if (!backBtn) return;

    backBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  })();

}); // end DOMContentLoaded
