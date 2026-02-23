// Portfolio JavaScript - cleaned and consolidated
document.addEventListener('DOMContentLoaded', () => {
  // Collapse mobile navbar after clicking a link
  const navCollapse = document.querySelector('.navbar-collapse');
  document.querySelectorAll('#navbar a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bs = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
          bs.hide();
        }
      }
    });
  });

  // Reveal sections and animate skill bars using IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // animate contained skill bars
        entry.target.querySelectorAll('.progress.skill').forEach(el => {
          const bar = el.querySelector('.progress-bar');
          const val = el.getAttribute('data-value') || '0';
          if (bar) bar.style.width = val + '%';
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 }) : null;

  if (revealObserver) revealEls.forEach(el => revealObserver.observe(el));
  else revealEls.forEach(el => el.classList.add('active'));

  // Highlight nav link for visible sections
  const sections = document.querySelectorAll('main section[id], header#hero');
  if ('IntersectionObserver' in window && sections.length) {
    const navLinks = document.querySelectorAll('#navbar .nav-link');
    const secObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        if (!id) return;
        const link = document.querySelector('#navbar a.nav-link[href="#' + id + '"]');
        if (entry.isIntersecting) {
          navLinks.forEach(n => n.classList.remove('active'));
          if (link) link.classList.add('active');
        }
      });
    }, { threshold: 0.45 });
    sections.forEach(s => secObserver.observe(s));
  }

  // Simple contact form handling (client-side only)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (contactForm.name && contactForm.name.value) ? contactForm.name.value.trim() : '';
      const email = (contactForm.email && contactForm.email.value) ? contactForm.email.value.trim() : '';
      const message = (contactForm.message && contactForm.message.value) ? contactForm.message.value.trim() : '';
      if (!name || !email || !message) {
        alert('Please fill all fields before sending.');
        return;
      }
      const btn = contactForm.querySelector('button[type="submit"]');
      const orig = btn ? btn.innerHTML : null;
      if (btn) { btn.disabled = true; btn.innerHTML = 'Sending...'; }
      // Simulate send
      setTimeout(() => {
        alert('Message sent — thank you!');
        contactForm.reset();
        if (btn) { btn.disabled = false; btn.innerHTML = orig; }
      }, 900);
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar small shadow when scrolled
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  // Optional typing (only if .typed exists)
  const typedEl = document.querySelector('.typed');
  if (typedEl) {
    const text = 'Python Full Stack Developer';
    let idx = 0;
    const speed = 60;
    const type = () => {
      if (idx <= text.length) {
        typedEl.textContent = text.slice(0, idx);
        idx++;
        setTimeout(type, speed);
      }
    };
    type();
  }

  // Theme toggle: persist preference and apply
  const themeToggle = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', 'true');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      }
    } else {
      document.body.classList.remove('dark-mode');
      if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', 'false');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      }
    }
  };

  // Initialize theme from localStorage or prefers-color-scheme
  const stored = localStorage.getItem('theme');
  if (stored) applyTheme(stored);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark-mode');
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }
});
