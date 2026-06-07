/* =========================================================
   12 Stones Church — Interactions
   ========================================================= */
(function () {
  'use strict';

  /* ---- Sticky header styling on scroll ---- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile navigation toggle ---- */
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  menu.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', closeMenu)
  );

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---- Stripe donate button ----
     When a real Stripe Payment Link is set on data-stripe-payment-link,
     the button opens it. Until then it gently prompts to configure one. */
  const donate = document.getElementById('donateButton');
  if (donate) {
    donate.addEventListener('click', (e) => {
      const link = donate.getAttribute('data-stripe-payment-link');
      if (!link || link.indexOf('http') !== 0) {
        e.preventDefault();
        alert('Online giving is being set up. Add your Stripe Payment Link to enable secure donations.');
      } else {
        donate.setAttribute('href', link);
      }
    });
  }

  /* ---- Netlify contact form (AJAX submit) ---- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'contact__status';
      status.textContent = 'Sending…';

      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString(),
        });
        if (res.ok) {
          form.reset();
          status.textContent = 'Thank you! We will be in touch soon.';
          status.classList.add('is-ok');
        } else {
          throw new Error('Request failed');
        }
      } catch (err) {
        status.textContent = 'Something went wrong. Please try again or email us directly.';
        status.classList.add('is-err');
      }
    });
  }

  /* ---- Footer year (kept in sync if needed) ---- */
})();
