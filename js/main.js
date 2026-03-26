/* ============================================================
   BAYNE & CO TIMEPIECES — main.js
   Global: nav scroll, custom cursor, mobile menu, scroll reveal
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Sticky Nav ---- */
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Set active nav link ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.replace('./', '') === currentPage) {
      a.classList.add('active');
    }
  });

  /* ---- Custom Cursor ---- */
  const cursor = document.querySelector('.cursor');
  if (cursor && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('visible');
    });

    document.addEventListener('mouseleave', () => cursor.classList.remove('visible'));

    // Smooth cursor follow
    function animateCursor() {
      curX += (mouseX - curX) * 0.15;
      curY += (mouseY - curY) * 0.15;
      cursor.style.left = curX + 'px';
      cursor.style.top  = curY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Expand on hover of interactive elements
    document.querySelectorAll('a, button, .product-card, .gallery-thumb, .accordion-trigger, select').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
    });
  }

  /* ---- Mobile Menu ---- */
  const hamburger  = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Scroll Reveal ---- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
  }

  /* ---- Newsletter form (mailto fallback) ---- */
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const email = form.querySelector('.newsletter-input')?.value.trim();
      if (!email) return;
      // Mailchimp or mailto fallback
      const subject = encodeURIComponent('Newsletter Signup — Bayne & Co');
      const body = encodeURIComponent(`Please add ${email} to the Bayne & Co Timepieces newsletter.`);
      window.location.href = `mailto:scott@baynechrono.com?subject=${subject}&body=${body}`;
      form.reset();
      showToast('Thank you for subscribing.');
    });
  });

  /* ---- Contact form ---- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = contactForm.querySelector('#contact-name')?.value.trim();
      const email   = contactForm.querySelector('#contact-email')?.value.trim();
      const message = contactForm.querySelector('#contact-message')?.value.trim();
      if (!name || !email || !message) return;
      const subject = encodeURIComponent(`Inquiry from ${name} — baynechrono.com`);
      const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:scott@baynechrono.com?subject=${subject}&body=${body}`;
    });
  }

  /* ---- Hero stagger animation ---- */
  document.querySelectorAll('.hero-content .animate-in').forEach((el, i) => {
    el.style.animationDelay = (0.15 + i * 0.15) + 's';
  });

});
