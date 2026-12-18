/* ==========================================================================
   VECTR FOOTWEAR — SCROLL & HERO ANIMATIONS
   ========================================================================== */

window.VECTR = window.VECTR || {};

VECTR.Animations = {
  _observer: null,

  init() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.reveal-text, .reveal-clip, .reveal-up');

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    this._observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this._observer.unobserve(entry.target);
          }
        });
        // Hero Swiper Slider
    const slides = document.querySelectorAll('.hero-swiper__slide');
    const dots = document.querySelectorAll('.hero-swiper__dot');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (slides.length) {
      let current = 0;
      const goTo = (idx) => {
        slides[current].classList.remove('is-active');
        if (dots[current]) dots[current].classList.remove('is-active');
        current = (idx + slides.length) % slides.length;
        slides[current].classList.add('is-active');
        if (dots[current]) dots[current].classList.add('is-active');
      };
      if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
      dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
      setInterval(() => goTo(current + 1), 4500);
    }
  },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach((el) => this._observer.observe(el));

    // Subtle Hero Parallax
    const heroImg = document.querySelector('.hero__image');
    if (heroImg && !reduced) {
      window.addEventListener(
        'scroll',
        () => {
          const y = window.scrollY;
          if (y < 900) {
            heroImg.style.transform = `scale(1.04) translateY(${y * 0.08}px)`;
          }
          // Hero Swiper Slider
    const slides = document.querySelectorAll('.hero-swiper__slide');
    const dots = document.querySelectorAll('.hero-swiper__dot');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (slides.length) {
      let current = 0;
      const goTo = (idx) => {
        slides[current].classList.remove('is-active');
        if (dots[current]) dots[current].classList.remove('is-active');
        current = (idx + slides.length) % slides.length;
        slides[current].classList.add('is-active');
        if (dots[current]) dots[current].classList.add('is-active');
      };
      if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
      dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
      setInterval(() => goTo(current + 1), 4500);
    }
  },
        { passive: true }
      );
    }
    // Hero Swiper Slider
    const slides = document.querySelectorAll('.hero-swiper__slide');
    const dots = document.querySelectorAll('.hero-swiper__dot');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (slides.length) {
      let current = 0;
      const goTo = (idx) => {
        slides[current].classList.remove('is-active');
        if (dots[current]) dots[current].classList.remove('is-active');
        current = (idx + slides.length) % slides.length;
        slides[current].classList.add('is-active');
        if (dots[current]) dots[current].classList.add('is-active');
      };
      if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
      dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
      setInterval(() => goTo(current + 1), 4500);
    }
  },

  refresh(root = document) {
    const targets = root.querySelectorAll('.reveal-text:not(.is-visible), .reveal-clip:not(.is-visible), .reveal-up:not(.is-visible)');
    if (!this._observer) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    targets.forEach((el) => this._observer.observe(el));
  }
};
