// ---- Typewriter ----
  const phrases = [
    'APIs de alto rendimiento.',
    'Arquitecturas cloud resilientes.',
    'Sistemas backend escalables.',
    'Flujos asincrónicos robustos.',
  ];
  let pi = 0, ci = 0, deleting = false;
  const el = document.getElementById('typewriter');

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 40 : 70);
  }
  type();

  // ---- Scroll animations ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));

  // ---- Nav shrink ----
  window.addEventListener('scroll', () => {
    document.querySelector('nav').style.padding =
      window.scrollY > 60 ? '.8rem 3rem' : '1.2rem 3rem';
  });