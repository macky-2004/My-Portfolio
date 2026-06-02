// ===== SMOOTH SCROLL FOR INTERNAL LINKS =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== SKILL BAR ANIMATION =====
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const animateSkillBars = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width') || '0';
        bar.style.width = width + '%';
      }
    });
  };

  const skillObserver = new IntersectionObserver(animateSkillBars, {
    threshold: 0.3
  });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ===== PARALLAX EFFECT ON HERO =====
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroContent = hero.querySelector('.hero-content');
      const heroImage = hero.querySelector('.hero-image');
      if (heroContent && scrollY < hero.offsetHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.1}px)`;
      }
      if (heroImage && scrollY < hero.offsetHeight) {
        heroImage.style.transform = `translateY(${scrollY * 0.05}px)`;
      }
    });
  }
});
