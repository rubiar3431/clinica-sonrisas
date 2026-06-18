  // Navbar scroll state
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => {
    const open = menu.style.display === 'block';
    menu.style.display = open ? 'none' : 'block';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.style.display = 'none'; }));

  // Reveal on scroll
  function finalize(el) {
    el.style.transition = 'none';
    el.style.opacity = '1';
    el.style.transform = 'none';
  }
  function reveal(el) {
    el.classList.add('in');
    setTimeout(() => finalize(el), 800);
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(finalize);
  }
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.in)').forEach(finalize);
  }, 1600);

  // Form validation + fake submit
  const form = document.getElementById('citaForm');
  const success = document.getElementById('formSuccess');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRe = /^[+]?[\d\s().-]{7,}$/;

  function validateField(field) {
    const input = field.querySelector('input, select, textarea');
    if (!input || !input.hasAttribute('required')) return true;
    let ok = input.value.trim() !== '';
    if (ok && input.type === 'email') ok = emailRe.test(input.value.trim());
    if (ok && input.type === 'tel') ok = phoneRe.test(input.value.trim());
    field.classList.toggle('invalid', !ok);
    return ok;
  }

  form.querySelectorAll('input, select, textarea').forEach(input => {
    const f = input.closest('.field');
    input.addEventListener('blur', () => validateField(f));
    input.addEventListener('input', () => { if (f.classList.contains('invalid')) validateField(f); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allOk = true;
    form.querySelectorAll('.field').forEach(field => {
      if (!validateField(field)) allOk = false;
    });
    if (!allOk) {
      const firstBad = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstBad) firstBad.focus();
      return;
    }
    form.style.display = 'none';
    success.style.display = 'block';
  });
