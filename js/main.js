// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {

  // ===== HAMBURGER MENU =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
  }

  // Close nav on link click (mobile)
  if (navLinks) {
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ===== THEME TOGGLE =====
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');

  function setTheme(mode) {
    if (mode === 'light') {
      document.body.classList.add('light-mode');
      if (themeIcon) themeIcon.textContent = '\u2600';
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-mode');
      if (themeIcon) themeIcon.textContent = '\u263E';
      localStorage.setItem('theme', 'dark');
    }
  }

  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light-mode');
      setTheme(isLight ? 'dark' : 'light');
    });
  }

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== IMAGE ERROR FALLBACK =====
  document.querySelectorAll('.profile-img').forEach(img => {
    img.addEventListener('error', function handleError() {
      this.removeEventListener('error', handleError);
      this.classList.add('img-fallback-hidden');
      const wrapper = this.parentElement;
      if (!wrapper.querySelector('.initials-fallback')) {
        wrapper.classList.add('img-placeholder');
        const initials = document.createElement('span');
        initials.className = 'initials-fallback';
        initials.textContent = 'MR';
        wrapper.appendChild(initials);
      }
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event('error'));
    }
  });

  // ===== REVEAL ON SCROLL =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));
});
